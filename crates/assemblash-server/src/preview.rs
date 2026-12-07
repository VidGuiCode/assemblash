//! The preview render: its region, its encoding, and its two caches.
//!
//! A preview is asked for many times for one document: once for each zoom
//! step, once for each pan above 100 %, three times after each edit. Two
//! things are kept between those requests, and both are bounded:
//!
//! * **the parsed tree** — the SVG of a document, parsed, with every embedded
//!   image already decoded out of its data URI. Building it does not depend
//!   on the scale or on the region, so one tree serves every zoom step of one
//!   document;
//! * **the encoded bytes** — the PNG of one tree at one scale, one region, and
//!   one encoding. A request that was answered before is answered again
//!   without a render.
//!
//! Neither cache can change a pixel. A hit returns what the same request
//! would have built: the key of a tree is the content of the document, the
//! identity of the loaded fonts, and the identity of the asset files, and the
//! key of the bytes adds the scale, the region, and the encoding. A request
//! with no region and the default encoding returns the bytes of the PNG
//! export (PRD §16.3), whether it came from a cache or not.

use std::collections::HashMap;
use std::hash::Hash;
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Arc, Mutex};

use assemblash_core::Document;
use assemblash_renderer::raster::PngMetadata;
use assemblash_renderer::{AssetHrefs, LoadedFonts, Region, RenderError, RenderTree};
use axum::body::Bytes;
use axum::http::StatusCode;
use serde_json::json;

use crate::error::ApiError;

/// The code for a preview region that is partial, not a number, not finite,
/// empty, or outside the canvas.
pub const INVALID_PREVIEW_REGION: &str = "invalidPreviewRegion";
/// The code for an `encode` value that is not `fast`.
pub const INVALID_PREVIEW_ENCODING: &str = "invalidPreviewEncoding";
/// The code for a region request whose scale or output is above the limit.
pub const PREVIEW_TOO_LARGE: &str = "previewTooLarge";

/// The largest scale of a region request.
pub const MAX_REGION_SCALE: f32 = 32.0;
/// The largest width and the largest height, in pixels, of a region request.
pub const MAX_REGION_SIDE: u32 = 4096;

/// How many parsed trees the server keeps.
///
/// One committed edit asks for three renders of three documents: the canvas,
/// the canvas without the dragged layers, and the dragged layers alone. Four
/// holds those and one more.
pub const PREVIEW_TREE_CACHE_ENTRIES: usize = 4;
/// The most SVG text, in bytes, the kept trees were parsed from.
///
/// A tree holds the bytes of every image it embeds, so the length of its SVG
/// text is an estimate of its size. A tree above this bound is rendered and
/// not kept.
pub const PREVIEW_TREE_CACHE_BYTES: usize = 256 * 1024 * 1024;
/// The most encoded preview bytes the server keeps.
pub const PREVIEW_BYTES_CACHE_BYTES: usize = 64 * 1024 * 1024;
/// How many encoded previews the server keeps.
pub const PREVIEW_BYTES_CACHE_ENTRIES: usize = 256;

/// Slack, in document units, for a region edge that a client computed with
/// floating-point arithmetic.
const REGION_EPSILON: f64 = 1e-6;

/// How the PNG of a preview is compressed.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
pub enum PngEncoding {
    /// The compression of the PNG export. The bytes are the export's bytes.
    Export,
    /// Fast compression. The same pixels in a larger file.
    Fast,
}

/// Reads the `encode` parameter of a preview request.
pub fn parse_encoding(raw: Option<&str>) -> Result<PngEncoding, ApiError> {
    match raw {
        None => Ok(PngEncoding::Export),
        Some("fast") => Ok(PngEncoding::Fast),
        Some(other) => Err(ApiError::new(
            StatusCode::BAD_REQUEST,
            INVALID_PREVIEW_ENCODING,
            format!("encode must be \"fast\" or absent, got {other:?}"),
        )
        .with_details(json!({ "encode": other, "allowed": ["fast"] }))),
    }
}

/// Reads the `x`, `y`, `w` and `h` parameters of a preview request.
///
/// All four or none. Each is a finite number; the width and the height are
/// positive and the corner is not negative. Whether the region is inside the
/// canvas is a question for [`check_region`], which has the document.
pub fn parse_region(
    x: Option<&str>,
    y: Option<&str>,
    w: Option<&str>,
    h: Option<&str>,
) -> Result<Option<Region>, ApiError> {
    let given = [("x", x), ("y", y), ("w", w), ("h", h)];
    if given.iter().all(|(_, value)| value.is_none()) {
        return Ok(None);
    }
    let missing: Vec<&str> = given
        .iter()
        .filter(|(_, value)| value.is_none())
        .map(|(name, _)| *name)
        .collect();
    if !missing.is_empty() {
        return Err(invalid_region(format!(
            "a preview region needs x, y, w and h together; {} is missing",
            missing.join(", ")
        ))
        .with_details(json!({ "missing": missing })));
    }

    let mut numbers = [0.0_f64; 4];
    for (slot, (name, value)) in numbers.iter_mut().zip(given) {
        let raw = value.unwrap_or_default();
        let number = raw
            .trim()
            .parse::<f64>()
            .ok()
            .filter(|number| number.is_finite());
        let Some(number) = number else {
            return Err(
                invalid_region(format!("{name} must be a finite number, got {raw:?}"))
                    .with_details(json!({ "parameter": name, "value": raw })),
            );
        };
        // `+ 0.0` turns a negative zero into zero, so the two spell one key.
        *slot = number + 0.0;
    }
    let [x, y, width, height] = numbers;
    let details = json!({ "x": x, "y": y, "w": width, "h": height });
    if width <= 0.0 || height <= 0.0 {
        return Err(invalid_region("w and h must be greater than 0").with_details(details));
    }
    if x < -REGION_EPSILON || y < -REGION_EPSILON {
        return Err(invalid_region("x and y must not be negative").with_details(details));
    }
    Ok(Some(Region {
        x,
        y,
        width,
        height,
    }))
}

/// Checks a region against the canvas and against the output limits.
///
/// `scale` is checked here as well: a region request has a ceiling on its
/// scale that a request for the whole canvas does not have.
pub fn check_region(region: &Region, scale: f32, document: &Document) -> Result<(), ApiError> {
    // The same refusal a request for the whole canvas gets from the renderer.
    if !scale.is_finite() || scale <= 0.0 {
        return Err(RenderError::InvalidScale(scale).into());
    }

    let canvas = &document.canvas;
    if region.x + region.width > canvas.width + REGION_EPSILON
        || region.y + region.height > canvas.height + REGION_EPSILON
    {
        return Err(invalid_region(format!(
            "the region {}, {}, {} x {} is not inside the {} x {} canvas",
            region.x, region.y, region.width, region.height, canvas.width, canvas.height
        ))
        .with_details(json!({
            "x": region.x,
            "y": region.y,
            "w": region.width,
            "h": region.height,
            "canvasWidth": canvas.width,
            "canvasHeight": canvas.height,
        })));
    }

    if scale > MAX_REGION_SCALE {
        return Err(ApiError::new(
            StatusCode::BAD_REQUEST,
            PREVIEW_TOO_LARGE,
            format!("a region preview has a maximum scale of {MAX_REGION_SCALE}, got {scale}"),
        )
        .with_details(json!({ "scale": scale, "maxScale": MAX_REGION_SCALE })));
    }

    // Measured in f64 before it becomes a pixel count, so a size that does
    // not fit a u32 is still compared honestly.
    let width = (region.width * f64::from(scale)).round();
    let height = (region.height * f64::from(scale)).round();
    let limit = f64::from(MAX_REGION_SIDE);
    if width > limit || height > limit {
        return Err(ApiError::new(
            StatusCode::BAD_REQUEST,
            PREVIEW_TOO_LARGE,
            format!(
                "a region preview has a maximum size of {MAX_REGION_SIDE} x {MAX_REGION_SIDE} \
                 pixels, got {width} x {height}"
            ),
        )
        .with_details(json!({
            "width": width,
            "height": height,
            "maxWidth": MAX_REGION_SIDE,
            "maxHeight": MAX_REGION_SIDE,
        })));
    }
    if width < 1.0 || height < 1.0 {
        return Err(invalid_region(format!(
            "the region is smaller than one pixel at scale {scale}"
        ))
        .with_details(json!({
            "w": region.width,
            "h": region.height,
            "scale": scale,
        })));
    }
    Ok(())
}

fn invalid_region(message: impl Into<String>) -> ApiError {
    ApiError::new(StatusCode::BAD_REQUEST, INVALID_PREVIEW_REGION, message)
}

/// One slot of a [`SharedCache`]: the value, and the lock a build holds.
///
/// A request that finds the slot locked waits for the build that holds it,
/// and then reads the value that build left. That is what makes two requests
/// for one thing build it once.
struct Slot<V> {
    value: Mutex<Option<V>>,
}

struct CacheEntry<V> {
    slot: Arc<Slot<V>>,
    /// What the value counts for against the bound. 0 until it is built.
    cost: usize,
    /// Whether the build ended and the value is counted.
    settled: bool,
    /// The clock reading of the last request for this entry.
    used: u64,
}

struct CacheInner<K, V> {
    entries: HashMap<K, CacheEntry<V>>,
    clock: u64,
}

/// A bounded cache that builds each value once.
///
/// Bounded two ways: by the number of values, and by the sum of what each
/// value says it costs. When a bound is passed, the value that was asked for
/// longest ago goes first. A value that costs more than the whole bound is
/// handed to its request and not kept.
///
/// The cache lock is held only to find, add, or remove an entry. A build runs
/// under the lock of its own slot, so a build of one key never waits for a
/// build of another.
pub(crate) struct SharedCache<K, V> {
    max_entries: usize,
    max_cost: usize,
    inner: Mutex<CacheInner<K, V>>,
}

impl<K: Clone + Eq + Hash, V: Clone> SharedCache<K, V> {
    pub(crate) fn new(max_entries: usize, max_cost: usize) -> Self {
        Self {
            max_entries,
            max_cost,
            inner: Mutex::new(CacheInner {
                entries: HashMap::new(),
                clock: 0,
            }),
        }
    }

    /// The cache holds only values that can be built again, so a lock that a
    /// panic poisoned is safe to keep using: the worst it holds is an entry
    /// that misses.
    fn lock(&self) -> std::sync::MutexGuard<'_, CacheInner<K, V>> {
        self.inner
            .lock()
            .unwrap_or_else(std::sync::PoisonError::into_inner)
    }

    /// The value for `key`, built with `build` when the cache does not have
    /// it. `build` gives the value and its cost.
    ///
    /// A failed build is not kept. Each request that waited for it builds for
    /// itself, so each one gets its own error.
    pub(crate) fn get_or_build<E>(
        &self,
        key: &K,
        build: impl FnOnce() -> Result<(V, usize), E>,
    ) -> Result<V, E> {
        let slot = {
            let mut inner = self.lock();
            inner.clock += 1;
            let clock = inner.clock;
            let entry = inner
                .entries
                .entry(key.clone())
                .or_insert_with(|| CacheEntry {
                    slot: Arc::new(Slot {
                        value: Mutex::new(None),
                    }),
                    cost: 0,
                    settled: false,
                    used: clock,
                });
            entry.used = clock;
            Arc::clone(&entry.slot)
        };

        let mut value = slot
            .value
            .lock()
            .unwrap_or_else(std::sync::PoisonError::into_inner);
        if let Some(value) = value.as_ref() {
            return Ok(value.clone());
        }
        match build() {
            Ok((built, cost)) => {
                *value = Some(built.clone());
                drop(value);
                self.settle(key, &slot, cost);
                Ok(built)
            }
            Err(error) => {
                drop(value);
                self.forget_slot(key, &slot);
                Err(error)
            }
        }
    }

    /// Counts a built value, and makes room for it.
    fn settle(&self, key: &K, slot: &Arc<Slot<V>>, cost: usize) {
        let mut inner = self.lock();
        let Some(entry) = inner.entries.get_mut(key) else {
            return;
        };
        if !Arc::ptr_eq(&entry.slot, slot) {
            // The entry was dropped while this value was built, and another
            // request started again. This value served its own request.
            return;
        }
        if cost > self.max_cost {
            inner.entries.remove(key);
            return;
        }
        entry.cost = cost;
        entry.settled = true;

        loop {
            let settled = inner.entries.values().filter(|entry| entry.settled);
            let (count, total) = settled.fold((0_usize, 0_usize), |(count, total), entry| {
                (count + 1, total.saturating_add(entry.cost))
            });
            if count <= self.max_entries && total <= self.max_cost {
                break;
            }
            let oldest = inner
                .entries
                .iter()
                .filter(|(other, entry)| entry.settled && *other != key)
                .min_by_key(|(_, entry)| entry.used)
                .map(|(other, _)| other.clone());
            match oldest {
                Some(oldest) => {
                    inner.entries.remove(&oldest);
                }
                // Only the new value is left, and it fits the bound alone.
                None => break,
            }
        }
    }

    /// Removes the entry of a build that failed.
    fn forget_slot(&self, key: &K, slot: &Arc<Slot<V>>) {
        let mut inner = self.lock();
        if inner
            .entries
            .get(key)
            .is_some_and(|entry| Arc::ptr_eq(&entry.slot, slot))
        {
            inner.entries.remove(key);
        }
    }

    /// Removes every entry whose key `matches`.
    pub(crate) fn remove_where(&self, matches: impl Fn(&K) -> bool) {
        self.lock().entries.retain(|key, _| !matches(key));
    }

    /// Removes every entry.
    pub(crate) fn clear(&self) {
        self.lock().entries.clear();
    }

    /// How many built values the cache holds, and what they cost together.
    pub(crate) fn usage(&self) -> (usize, usize) {
        self.lock()
            .entries
            .values()
            .filter(|entry| entry.settled)
            .fold((0, 0), |(count, total), entry| {
                (count + 1, total + entry.cost)
            })
    }
}

/// What decides a parsed tree.
#[derive(Debug, Clone, PartialEq, Eq, Hash)]
struct TreeKey {
    /// The project, so its entries can go when it closes.
    project: String,
    /// The hash of the document as it is rendered, after `only` or `exclude`.
    ///
    /// The content and not the version number: an undo goes back to a version
    /// number that a different edit can then reuse, and an imported asset
    /// changes the document with no new version. Two documents with one hash
    /// are one document, so a new version never gets an old tree.
    document: String,
    /// Which loaded font set (see `AppState::fonts_for_keyed`).
    fonts: u64,
    /// Which build of the asset data URIs (see `HrefCache::get_keyed`).
    assets: u64,
}

/// What decides the bytes of one preview.
#[derive(Debug, Clone, PartialEq, Eq, Hash)]
struct BytesKey {
    tree: TreeKey,
    /// The bits of the scale.
    scale: u32,
    /// The bits of `x`, `y`, `width`, `height`.
    region: Option<[u64; 4]>,
    encoding: PngEncoding,
}

/// Everything one preview render needs, already resolved.
pub(crate) struct PreviewJob {
    /// The project id.
    pub(crate) project: String,
    /// The document as it is rendered, after `only` or `exclude`.
    pub(crate) document: Document,
    pub(crate) fonts: LoadedFonts,
    pub(crate) fonts_generation: u64,
    pub(crate) hrefs: Arc<AssetHrefs>,
    pub(crate) assets_generation: u64,
    pub(crate) scale: f32,
    pub(crate) region: Option<Region>,
    pub(crate) encoding: PngEncoding,
}

/// What the preview caches hold and how much work they did, for tests.
#[doc(hidden)]
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub struct PreviewCacheStats {
    /// Parsed trees held now.
    pub trees: usize,
    /// The SVG bytes those trees were parsed from.
    pub tree_bytes: usize,
    /// Trees parsed since the server started.
    pub tree_builds: u64,
    /// Encoded previews held now.
    pub images: usize,
    /// The bytes of those previews.
    pub image_bytes: usize,
    /// Rasterizations since the server started.
    pub renders: u64,
}

/// The parsed trees and the encoded previews of the open projects.
pub(crate) struct PreviewCache {
    trees: SharedCache<TreeKey, Arc<RenderTree>>,
    images: SharedCache<BytesKey, Bytes>,
    tree_builds: AtomicU64,
    renders: AtomicU64,
}

impl Default for PreviewCache {
    fn default() -> Self {
        Self {
            trees: SharedCache::new(PREVIEW_TREE_CACHE_ENTRIES, PREVIEW_TREE_CACHE_BYTES),
            images: SharedCache::new(PREVIEW_BYTES_CACHE_ENTRIES, PREVIEW_BYTES_CACHE_BYTES),
            tree_builds: AtomicU64::new(0),
            renders: AtomicU64::new(0),
        }
    }
}

impl PreviewCache {
    /// The PNG of one preview request.
    ///
    /// Blocks while it parses, rasterizes, and encodes, or while it waits for
    /// another request that builds the same thing. Call it on the blocking
    /// pool.
    pub(crate) fn render(&self, job: PreviewJob) -> Result<Bytes, ApiError> {
        let serialized = serde_json::to_vec(&job.document).map_err(|error| {
            ApiError::new(
                StatusCode::INTERNAL_SERVER_ERROR,
                "internal",
                format!("the document could not be serialized: {error}"),
            )
        })?;
        let tree_key = TreeKey {
            project: job.project.clone(),
            document: assemblash_core::storage::hash_bytes(&serialized),
            fonts: job.fonts_generation,
            assets: job.assets_generation,
        };
        drop(serialized);
        let bytes_key = BytesKey {
            tree: tree_key.clone(),
            scale: job.scale.to_bits(),
            region: job.region.map(|region| {
                [
                    region.x.to_bits(),
                    region.y.to_bits(),
                    region.width.to_bits(),
                    region.height.to_bits(),
                ]
            }),
            encoding: job.encoding,
        };

        self.images.get_or_build(&bytes_key, || {
            let tree = self.trees.get_or_build(&tree_key, || {
                self.tree_builds.fetch_add(1, Ordering::Relaxed);
                let tree =
                    assemblash_renderer::document_to_tree(&job.document, &job.fonts, &job.hrefs)?;
                let cost = tree.source_bytes();
                Ok::<_, ApiError>((Arc::new(tree), cost))
            })?;

            self.renders.fetch_add(1, Ordering::Relaxed);
            let pixmap = match job.region {
                Some(region) => {
                    assemblash_renderer::tree_region_to_pixmap(&tree, region, job.scale)?
                }
                None => assemblash_renderer::tree_to_pixmap(&tree, job.scale)?,
            };
            // No timestamp: two renders of an unchanged document are
            // identical, which is what makes a byte comparison trustworthy.
            let metadata = PngMetadata::for_document(&job.document);
            let png = match job.encoding {
                PngEncoding::Export => assemblash_renderer::pixmap_to_png(&pixmap, &metadata)?,
                PngEncoding::Fast => assemblash_renderer::pixmap_to_png_fast(&pixmap, &metadata)?,
            };
            let cost = png.len();
            Ok((Bytes::from(png), cost))
        })
    }

    /// Drops everything kept for one project.
    pub(crate) fn forget_project(&self, project: &str) {
        self.images.remove_where(|key| key.tree.project == project);
        self.trees.remove_where(|key| key.project == project);
    }

    /// Drops everything.
    pub(crate) fn clear(&self) {
        self.images.clear();
        self.trees.clear();
    }

    pub(crate) fn stats(&self) -> PreviewCacheStats {
        let (trees, tree_bytes) = self.trees.usage();
        let (images, image_bytes) = self.images.usage();
        PreviewCacheStats {
            trees,
            tree_bytes,
            tree_builds: self.tree_builds.load(Ordering::Relaxed),
            images,
            image_bytes,
            renders: self.renders.load(Ordering::Relaxed),
        }
    }
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

    use super::*;

    fn built(value: u32, cost: usize) -> Result<(u32, usize), String> {
        Ok((value, cost))
    }

    #[test]
    fn a_value_is_built_once_and_served_again() {
        let cache: SharedCache<&str, u32> = SharedCache::new(4, 100);
        let mut builds = 0;
        for _ in 0..3 {
            let value = cache.get_or_build(&"a", || {
                builds += 1;
                built(7, 10)
            });
            assert_eq!(value, Ok(7));
        }
        assert_eq!(builds, 1, "the second and third requests are hits");
        assert_eq!(cache.usage(), (1, 10));
    }

    #[test]
    fn the_entry_count_is_bounded_and_the_oldest_request_goes_first() {
        let cache: SharedCache<u32, u32> = SharedCache::new(2, 1000);
        cache.get_or_build(&1, || built(1, 1)).unwrap();
        cache.get_or_build(&2, || built(2, 1)).unwrap();
        // A request for 1 makes 2 the oldest.
        cache
            .get_or_build(&1, || Err("1 must be a hit".to_owned()))
            .unwrap();
        cache.get_or_build(&3, || built(3, 1)).unwrap();
        assert_eq!(cache.usage(), (2, 2), "never more than two entries");

        cache
            .get_or_build(&1, || Err("1 was used last and must stay".to_owned()))
            .unwrap();
        cache
            .get_or_build(&3, || Err("3 is new and must stay".to_owned()))
            .unwrap();
        let mut rebuilt = false;
        cache
            .get_or_build(&2, || {
                rebuilt = true;
                built(2, 1)
            })
            .unwrap();
        assert!(rebuilt, "2 was the oldest request, so it was evicted");
    }

    #[test]
    fn the_total_cost_is_bounded() {
        let cache: SharedCache<u32, u32> = SharedCache::new(100, 10);
        for key in 0..20 {
            cache.get_or_build(&key, || built(key, 4)).unwrap();
            let (count, cost) = cache.usage();
            assert!(cost <= 10, "{cost} bytes kept after {key}");
            assert!(count <= 2, "{count} entries kept after {key}");
        }
        assert_eq!(cache.usage(), (2, 8));
    }

    #[test]
    fn a_value_above_the_whole_bound_is_served_and_not_kept() {
        let cache: SharedCache<u32, u32> = SharedCache::new(100, 10);
        cache.get_or_build(&1, || built(1, 6)).unwrap();
        assert_eq!(cache.get_or_build(&2, || built(2, 11)), Ok(2));
        assert_eq!(cache.usage(), (1, 6), "the small entry is still there");
        let mut rebuilt = false;
        cache
            .get_or_build(&2, || {
                rebuilt = true;
                built(2, 11)
            })
            .unwrap();
        assert!(rebuilt, "the large value was never kept");
    }

    #[test]
    fn a_failed_build_is_not_kept() {
        let cache: SharedCache<u32, u32> = SharedCache::new(4, 100);
        let failed: Result<u32, String> = cache.get_or_build(&1, || Err("no".to_owned()));
        assert_eq!(failed, Err("no".to_owned()));
        assert_eq!(cache.usage(), (0, 0));
        assert_eq!(cache.get_or_build(&1, || built(5, 1)), Ok(5));
    }

    #[test]
    fn entries_are_removed_by_key_and_all_at_once() {
        let cache: SharedCache<(u32, u32), u32> = SharedCache::new(10, 100);
        for project in 0..2 {
            for scale in 0..3 {
                cache
                    .get_or_build(&(project, scale), || built(scale, 1))
                    .unwrap();
            }
        }
        cache.remove_where(|(project, _)| *project == 0);
        assert_eq!(cache.usage(), (3, 3));
        cache.clear();
        assert_eq!(cache.usage(), (0, 0));
    }

    #[test]
    fn two_requests_at_once_build_one_value() {
        let cache: Arc<SharedCache<u32, u32>> = Arc::new(SharedCache::new(4, 100));
        let builds = Arc::new(AtomicU64::new(0));
        let (started, wait_for_start) = std::sync::mpsc::channel();
        let (release, wait_for_release) = std::sync::mpsc::channel::<()>();

        let first = {
            let cache = Arc::clone(&cache);
            let builds = Arc::clone(&builds);
            std::thread::spawn(move || {
                cache.get_or_build(&1, || {
                    builds.fetch_add(1, Ordering::SeqCst);
                    started.send(()).unwrap();
                    wait_for_release.recv().unwrap();
                    built(9, 1)
                })
            })
        };
        // The first build holds its slot before the second request starts.
        wait_for_start.recv().unwrap();
        let second = {
            let cache = Arc::clone(&cache);
            let builds = Arc::clone(&builds);
            std::thread::spawn(move || {
                cache.get_or_build(&1, || {
                    builds.fetch_add(1, Ordering::SeqCst);
                    built(9, 1)
                })
            })
        };
        // Give the second request time to reach the slot and wait there.
        std::thread::sleep(std::time::Duration::from_millis(50));
        release.send(()).unwrap();

        assert_eq!(first.join().unwrap(), Ok(9));
        assert_eq!(second.join().unwrap(), Ok(9));
        assert_eq!(builds.load(Ordering::SeqCst), 1);
    }

    #[test]
    fn a_region_needs_all_four_numbers() {
        assert_eq!(parse_region(None, None, None, None).unwrap(), None);
        let region = parse_region(Some("10"), Some("20.5"), Some("30"), Some("40"))
            .unwrap()
            .unwrap();
        assert_eq!(
            region,
            Region {
                x: 10.0,
                y: 20.5,
                width: 30.0,
                height: 40.0
            }
        );

        for (x, y, w, h) in [
            (Some("1"), None, None, None),
            (Some("1"), Some("1"), Some("1"), None),
            (None, Some("1"), Some("1"), Some("1")),
            (Some("a"), Some("1"), Some("1"), Some("1")),
            (Some("NaN"), Some("1"), Some("1"), Some("1")),
            (Some("1"), Some("inf"), Some("1"), Some("1")),
            (Some("1"), Some("1"), Some("0"), Some("1")),
            (Some("1"), Some("1"), Some("1"), Some("-5")),
            (Some("-1"), Some("1"), Some("1"), Some("1")),
            (Some("1"), Some("-0.5"), Some("1"), Some("1")),
            (Some(""), Some("1"), Some("1"), Some("1")),
        ] {
            let refused = parse_region(x, y, w, h).unwrap_err();
            assert_eq!(
                refused.code(),
                INVALID_PREVIEW_REGION,
                "{x:?} {y:?} {w:?} {h:?}"
            );
            assert_eq!(refused.status(), StatusCode::BAD_REQUEST);
        }
    }

    #[test]
    fn negative_zero_and_zero_are_one_region() {
        let negative = parse_region(Some("-0"), Some("-0.0"), Some("5"), Some("5"))
            .unwrap()
            .unwrap();
        assert_eq!(negative.x.to_bits(), 0.0_f64.to_bits());
        assert_eq!(negative.y.to_bits(), 0.0_f64.to_bits());
    }

    #[test]
    fn encode_is_fast_or_absent() {
        assert_eq!(parse_encoding(None).unwrap(), PngEncoding::Export);
        assert_eq!(parse_encoding(Some("fast")).unwrap(), PngEncoding::Fast);
        for other in ["", "FAST", "best", "default"] {
            let refused = parse_encoding(Some(other)).unwrap_err();
            assert_eq!(refused.code(), INVALID_PREVIEW_ENCODING, "{other:?}");
            assert_eq!(refused.status(), StatusCode::BAD_REQUEST);
        }
    }
}
