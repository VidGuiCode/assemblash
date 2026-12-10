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
//!
//! # Memory
//!
//! The caches are not what a preview costs most. A render allocates the image
//! it draws into, and the rasterizer allocates one more image for each group
//! that has an opacity, a blend mode, a clip, a mask, or a filter. That image
//! can be 5 times as wide and 5 times as high as the image of the render, and
//! a filter makes copies of it. A region of 4096 x 4096 pixels is 64 MiB, and
//! one such group that covers it is 1,600 MiB more.
//!
//! Three things bound that:
//!
//! * the output limits of a region ([`MAX_REGION_SCALE`], [`MAX_REGION_SIDE`])
//!   and of the whole canvas ([`MAX_PREVIEW_SIDE`], [`MAX_PREVIEW_PIXELS`]);
//! * the padding limit of a region render
//!   ([`assemblash_renderer::REGION_RENDER_MAX_SIDE`]), which is not above
//!   [`MAX_REGION_SIDE`];
//! * [`PREVIEW_RENDER_PERMITS`]: the server rasterizes that many previews at
//!   the same time and no more. A request that a cache answers needs no
//!   permit. A request whose client went away before it got a permit does not
//!   render.

use std::collections::HashMap;
use std::hash::Hash;
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Arc, Mutex};

use tokio::sync::Semaphore;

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
/// The code for a request whose scale or output is above a limit, and for a
/// region that cannot be rendered right inside the padding limit.
pub const PREVIEW_TOO_LARGE: &str = "previewTooLarge";

/// The largest scale of a region request.
pub const MAX_REGION_SCALE: f32 = 32.0;
/// The largest width and the largest height, in pixels, of a region request.
pub const MAX_REGION_SIDE: u32 = 4096;

/// The largest width and the largest height, in pixels, of a request for the
/// whole canvas.
pub const MAX_PREVIEW_SIDE: u32 = 16_384;
/// The most pixels of a request for the whole canvas: 128 megapixels, which
/// is 512 MB for the image the render draws into.
pub const MAX_PREVIEW_PIXELS: u64 = 128_000_000;

/// How many previews the server rasterizes at the same time.
///
/// One render can allocate much more than its output (see the module text).
/// A client that goes away does not stop a render that started, so without
/// this bound each aborted request adds one more render.
pub const PREVIEW_RENDER_PERMITS: usize = 2;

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

/// Checks the scale of a preview request: a finite number above 0.
///
/// The refusal is the one the renderer gives for the same scale. The handler
/// asks first, so a request with a bad scale does no work.
pub fn check_scale(scale: f32) -> Result<(), ApiError> {
    if !scale.is_finite() || scale <= 0.0 {
        return Err(RenderError::InvalidScale(scale).into());
    }
    Ok(())
}

/// Checks a request for the whole canvas against the output limits.
///
/// The limits are on the pixels of the output, not on the scale: a small
/// canvas can have a large scale.
pub fn check_canvas(scale: f32, document: &Document) -> Result<(), ApiError> {
    check_scale(scale)?;

    // Measured in f64 before it becomes a pixel count, so a size that does
    // not fit a u32 is still compared honestly.
    let width = (document.canvas.width * f64::from(scale)).round();
    let height = (document.canvas.height * f64::from(scale)).round();
    let side = f64::from(MAX_PREVIEW_SIDE);
    if width > side || height > side || width * height > MAX_PREVIEW_PIXELS as f64 {
        return Err(ApiError::new(
            StatusCode::BAD_REQUEST,
            PREVIEW_TOO_LARGE,
            format!(
                "a preview of the whole canvas has a maximum side of {MAX_PREVIEW_SIDE} pixels \
                 and a maximum of {MAX_PREVIEW_PIXELS} pixels, got {width} x {height}"
            ),
        )
        .with_details(json!({
            "width": width,
            "height": height,
            "maxSide": MAX_PREVIEW_SIDE,
            "maxPixels": MAX_PREVIEW_PIXELS,
        })));
    }
    Ok(())
}

/// Checks a region against the canvas and against the output limits.
///
/// `scale` is checked here as well: a region request has a ceiling on its
/// scale that a request for the whole canvas does not have.
pub fn check_region(region: &Region, scale: f32, document: &Document) -> Result<(), ApiError> {
    // The same refusal a request for the whole canvas gets.
    check_scale(scale)?;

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
    ///
    /// `keep` is asked when the value is built, with the cache locked. When
    /// it says no, the value goes to its request and the cache does not keep
    /// it. A caller that removes entries (see [`SharedCache::remove_where`])
    /// uses it so that a build that was running at that time cannot put an
    /// entry back.
    pub(crate) fn get_or_build<E>(
        &self,
        key: &K,
        keep: impl Fn() -> bool,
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
                self.settle(key, &slot, cost, keep);
                Ok(built)
            }
            Err(error) => {
                // The entry goes while this build still holds the slot. A
                // request that waited then builds for itself and finds no
                // entry to keep its value in, so this failure can never
                // remove a value that another build left.
                self.forget_slot(key, &slot);
                drop(value);
                Err(error)
            }
        }
    }

    /// The value for `key` if the cache has it, or if a build that is running
    /// now gives it. Waits for that build. Never builds.
    pub(crate) fn peek(&self, key: &K) -> Option<V> {
        let slot = {
            let mut inner = self.lock();
            inner.clock += 1;
            let clock = inner.clock;
            let entry = inner.entries.get_mut(key)?;
            entry.used = clock;
            Arc::clone(&entry.slot)
        };
        let value = slot
            .value
            .lock()
            .unwrap_or_else(std::sync::PoisonError::into_inner);
        value.clone()
    }

    /// Counts a built value, and makes room for it.
    fn settle(&self, key: &K, slot: &Arc<Slot<V>>, cost: usize, keep: impl Fn() -> bool) {
        let mut inner = self.lock();
        let Some(entry) = inner.entries.get_mut(key) else {
            return;
        };
        if !Arc::ptr_eq(&entry.slot, slot) {
            // The entry was dropped while this value was built, and another
            // request started again. This value served its own request.
            return;
        }
        if cost > self.max_cost || !keep() {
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
    ///
    /// Only the entry of that build: the entry has the same slot, and no
    /// value was counted for it.
    fn forget_slot(&self, key: &K, slot: &Arc<Slot<V>>) {
        let mut inner = self.lock();
        if inner
            .entries
            .get(key)
            .is_some_and(|entry| Arc::ptr_eq(&entry.slot, slot) && !entry.settled)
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
    /// The generation of the project when the request started (see
    /// [`PreviewCache::generation`]).
    pub(crate) generation: CacheGeneration,
}

/// A preview request with its cache keys.
pub(crate) struct PreparedPreview {
    job: PreviewJob,
    tree_key: TreeKey,
    bytes_key: BytesKey,
}

/// Which close of a project a cache entry is from.
///
/// Each close of a project, and each close of all projects, makes a new
/// generation. A request reads the generation before it reads the project. A
/// value is kept only if the generation is still the same then, so a render
/// that ends after its project closed leaves nothing in the caches.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub(crate) struct CacheGeneration {
    all: u64,
    project: u64,
}

#[derive(Default)]
struct Generations {
    all: AtomicU64,
    projects: Mutex<HashMap<String, u64>>,
}

impl Generations {
    fn projects(&self) -> std::sync::MutexGuard<'_, HashMap<String, u64>> {
        self.projects
            .lock()
            .unwrap_or_else(std::sync::PoisonError::into_inner)
    }

    fn of(&self, project: &str) -> CacheGeneration {
        CacheGeneration {
            all: self.all.load(Ordering::SeqCst),
            project: self.projects().get(project).copied().unwrap_or(0),
        }
    }

    fn close(&self, project: &str) {
        *self.projects().entry(project.to_owned()).or_insert(0) += 1;
    }

    fn close_all(&self) {
        self.all.fetch_add(1, Ordering::SeqCst);
    }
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
    generations: Generations,
    permits: Arc<Semaphore>,
    tree_builds: AtomicU64,
    renders: AtomicU64,
}

impl Default for PreviewCache {
    fn default() -> Self {
        Self {
            trees: SharedCache::new(PREVIEW_TREE_CACHE_ENTRIES, PREVIEW_TREE_CACHE_BYTES),
            images: SharedCache::new(PREVIEW_BYTES_CACHE_ENTRIES, PREVIEW_BYTES_CACHE_BYTES),
            generations: Generations::default(),
            permits: Arc::new(Semaphore::new(PREVIEW_RENDER_PERMITS)),
            tree_builds: AtomicU64::new(0),
            renders: AtomicU64::new(0),
        }
    }
}

impl PreviewCache {
    /// The generation of a project now. Read it before the project is read.
    pub(crate) fn generation(&self, project: &str) -> CacheGeneration {
        self.generations.of(project)
    }

    /// The permits of the renders (see [`PREVIEW_RENDER_PERMITS`]).
    ///
    /// A request takes one permit before it calls [`PreviewCache::render`],
    /// and keeps it until that call ends. It holds no lock of a cache while
    /// it waits for the permit.
    ///
    /// This cannot stop: each slot of a cache is locked only inside
    /// [`PreviewCache::render`], thus only by a request that has its permit.
    /// A request that has a permit can wait for a slot. A request that has a
    /// slot never waits for a permit.
    pub(crate) fn permits(&self) -> Arc<Semaphore> {
        Arc::clone(&self.permits)
    }

    /// Computes the cache keys of a request. Hashes the document, so call it
    /// on the blocking pool.
    pub(crate) fn prepare(&self, job: PreviewJob) -> Result<PreparedPreview, ApiError> {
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
        Ok(PreparedPreview {
            job,
            tree_key,
            bytes_key,
        })
    }

    /// The PNG of a request that was answered before, or that another request
    /// renders now. Waits for that render. Never renders, so it needs no
    /// permit. Call it on the blocking pool.
    pub(crate) fn cached(&self, prepared: &PreparedPreview) -> Option<Bytes> {
        self.images.peek(&prepared.bytes_key)
    }

    /// The PNG of one preview request.
    ///
    /// Blocks while it parses, rasterizes, and encodes, or while it waits for
    /// another request that builds the same thing. Call it on the blocking
    /// pool, with a permit (see [`PreviewCache::permits`]).
    pub(crate) fn render(&self, prepared: PreparedPreview) -> Result<Bytes, ApiError> {
        let PreparedPreview {
            job,
            tree_key,
            bytes_key,
        } = prepared;
        // A project that closed after this request started keeps nothing.
        let keep = || self.generations.of(&job.project) == job.generation;

        self.images.get_or_build(&bytes_key, keep, || {
            let tree = self.trees.get_or_build(&tree_key, keep, || {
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
    ///
    /// The new generation comes first. A render that ends after it is not
    /// kept, and a render that ended before it is removed here.
    pub(crate) fn forget_project(&self, project: &str) {
        self.generations.close(project);
        self.images.remove_where(|key| key.tree.project == project);
        self.trees.remove_where(|key| key.project == project);
    }

    /// Drops everything.
    pub(crate) fn clear(&self) {
        self.generations.close_all();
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

    /// The answer of a cache user that keeps each value.
    fn kept() -> bool {
        true
    }

    #[test]
    fn a_value_is_built_once_and_served_again() {
        let cache: SharedCache<&str, u32> = SharedCache::new(4, 100);
        let mut builds = 0;
        for _ in 0..3 {
            let value = cache.get_or_build(&"a", kept, || {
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
        cache.get_or_build(&1, kept, || built(1, 1)).unwrap();
        cache.get_or_build(&2, kept, || built(2, 1)).unwrap();
        // A request for 1 makes 2 the oldest.
        cache
            .get_or_build(&1, kept, || Err("1 must be a hit".to_owned()))
            .unwrap();
        cache.get_or_build(&3, kept, || built(3, 1)).unwrap();
        assert_eq!(cache.usage(), (2, 2), "never more than two entries");

        cache
            .get_or_build(&1, kept, || Err("1 was used last and must stay".to_owned()))
            .unwrap();
        cache
            .get_or_build(&3, kept, || Err("3 is new and must stay".to_owned()))
            .unwrap();
        let mut rebuilt = false;
        cache
            .get_or_build(&2, kept, || {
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
            cache.get_or_build(&key, kept, || built(key, 4)).unwrap();
            let (count, cost) = cache.usage();
            assert!(cost <= 10, "{cost} bytes kept after {key}");
            assert!(count <= 2, "{count} entries kept after {key}");
        }
        assert_eq!(cache.usage(), (2, 8));
    }

    #[test]
    fn a_value_above_the_whole_bound_is_served_and_not_kept() {
        let cache: SharedCache<u32, u32> = SharedCache::new(100, 10);
        cache.get_or_build(&1, kept, || built(1, 6)).unwrap();
        assert_eq!(cache.get_or_build(&2, kept, || built(2, 11)), Ok(2));
        assert_eq!(cache.usage(), (1, 6), "the small entry is still there");
        let mut rebuilt = false;
        cache
            .get_or_build(&2, kept, || {
                rebuilt = true;
                built(2, 11)
            })
            .unwrap();
        assert!(rebuilt, "the large value was never kept");
    }

    #[test]
    fn a_failed_build_is_not_kept() {
        let cache: SharedCache<u32, u32> = SharedCache::new(4, 100);
        let failed: Result<u32, String> = cache.get_or_build(&1, kept, || Err("no".to_owned()));
        assert_eq!(failed, Err("no".to_owned()));
        assert_eq!(cache.usage(), (0, 0));
        assert_eq!(cache.get_or_build(&1, kept, || built(5, 1)), Ok(5));
    }

    #[test]
    fn entries_are_removed_by_key_and_all_at_once() {
        let cache: SharedCache<(u32, u32), u32> = SharedCache::new(10, 100);
        for project in 0..2 {
            for scale in 0..3 {
                cache
                    .get_or_build(&(project, scale), kept, || built(scale, 1))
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
                cache.get_or_build(&1, kept, || {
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
                cache.get_or_build(&1, kept, || {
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
    fn a_value_that_is_not_to_keep_goes_to_its_request_only() {
        let cache: SharedCache<u32, u32> = SharedCache::new(4, 100);
        assert_eq!(cache.get_or_build(&1, || false, || built(7, 1)), Ok(7));
        assert_eq!(cache.usage(), (0, 0), "the value was not kept");
        assert_eq!(cache.peek(&1), None);
        // The next request builds again, and that value is kept.
        assert_eq!(cache.get_or_build(&1, kept, || built(8, 1)), Ok(8));
        assert_eq!(cache.usage(), (1, 1));
        assert_eq!(cache.peek(&1), Some(8));
    }

    #[test]
    fn a_peek_never_builds_and_never_adds_an_entry() {
        let cache: SharedCache<u32, u32> = SharedCache::new(4, 100);
        assert_eq!(cache.peek(&1), None);
        assert!(cache.lock().entries.is_empty(), "a peek adds no entry");
        cache.get_or_build(&1, kept, || built(3, 1)).unwrap();
        assert_eq!(cache.peek(&1), Some(3));
    }

    // The slot of a failed build is removed only while no value was counted
    // for it. A failure that comes late cannot remove a good value.
    #[test]
    fn a_failed_build_removes_only_its_own_entry() {
        let cache: SharedCache<u32, u32> = SharedCache::new(4, 100);
        cache.get_or_build(&1, kept, || built(5, 1)).unwrap();
        let slot = Arc::clone(&cache.lock().entries[&1].slot);
        cache.forget_slot(&1, &slot);
        assert_eq!(cache.usage(), (1, 1), "a counted value stays");
        assert_eq!(cache.peek(&1), Some(5));

        // Another slot for the same key is not this build's entry.
        let other = Arc::new(Slot {
            value: Mutex::new(None),
        });
        cache.forget_slot(&1, &other);
        assert_eq!(cache.usage(), (1, 1));
    }

    // A request waits for a build that then fails. The request builds for
    // itself. The entry of the failed build is gone before the request can
    // build, so the failure has nothing left to remove afterwards.
    #[test]
    fn a_request_that_waited_for_a_failed_build_gets_its_own_value() {
        for _ in 0..50 {
            let cache: Arc<SharedCache<u32, u32>> = Arc::new(SharedCache::new(4, 100));
            let (started, wait_for_start) = std::sync::mpsc::channel();
            let (release, wait_for_release) = std::sync::mpsc::channel::<()>();
            let failing = {
                let cache = Arc::clone(&cache);
                std::thread::spawn(move || {
                    cache.get_or_build(&1, kept, || {
                        started.send(()).unwrap();
                        wait_for_release.recv().unwrap();
                        Err::<(u32, usize), String>("no".to_owned())
                    })
                })
            };
            wait_for_start.recv().unwrap();
            let waiting = {
                let cache = Arc::clone(&cache);
                std::thread::spawn(move || cache.get_or_build(&1, kept, || built(5, 1)))
            };
            release.send(()).unwrap();
            assert_eq!(failing.join().unwrap(), Err("no".to_owned()));
            assert_eq!(waiting.join().unwrap(), Ok(5));

            // Whatever the order was, the cache is consistent: it has the
            // good value or it has nothing, and the next request gets 5.
            let (count, cost) = cache.usage();
            assert!(count <= 1 && cost == count, "{count} entries, cost {cost}");
            if count == 1 {
                assert_eq!(cache.peek(&1), Some(5));
            }
            assert_eq!(cache.get_or_build(&1, kept, || built(5, 1)), Ok(5));
            assert_eq!(cache.usage(), (1, 1));
        }
    }

    fn job(cache: &PreviewCache, project: &str, scale: f32) -> PreviewJob {
        let mut ids = assemblash_core::ids::SequentialIdSource::new();
        PreviewJob {
            project: project.to_owned(),
            document: Document::new(&mut ids, 40.0, 20.0),
            fonts: LoadedFonts::from_bytes([]),
            fonts_generation: 0,
            hrefs: Arc::new(AssetHrefs::new()),
            assets_generation: 0,
            scale,
            region: None,
            encoding: PngEncoding::Fast,
            generation: cache.generation(project),
        }
    }

    fn render(cache: &PreviewCache, job: PreviewJob) -> Bytes {
        let prepared = cache.prepare(job).unwrap();
        cache.render(prepared).unwrap()
    }

    // A request reads its project, the project closes, and then the request
    // renders. The render gives its bytes, and the caches keep nothing for
    // the closed project.
    #[test]
    fn a_render_that_ends_after_its_project_closed_is_not_kept() {
        let cache = PreviewCache::default();

        // The usual sequence: the render is kept, and the close removes it.
        let first = render(&cache, job(&cache, "poster", 1.0));
        let stats = cache.stats();
        assert_eq!((stats.trees, stats.images), (1, 1));
        cache.forget_project("poster");
        let stats = cache.stats();
        assert_eq!((stats.trees, stats.images), (0, 0));

        // The late sequence: the request starts, the project closes, the
        // request renders.
        let late = job(&cache, "poster", 1.0);
        let other = job(&cache, "other", 1.0);
        cache.forget_project("poster");
        assert_eq!(render(&cache, late), first, "the request has its answer");
        let stats = cache.stats();
        assert_eq!(
            (stats.trees, stats.images),
            (0, 0),
            "nothing is kept for a closed project"
        );
        // A close of one project does not change a request for another one.
        render(&cache, other);
        let stats = cache.stats();
        assert_eq!((stats.trees, stats.images), (1, 1));

        // A request that starts after the close is kept again.
        render(&cache, job(&cache, "poster", 1.0));
        let stats = cache.stats();
        assert_eq!((stats.trees, stats.images), (2, 2));

        // A close of all projects does the same for each project.
        let late = job(&cache, "poster", 2.0);
        cache.clear();
        render(&cache, late);
        let stats = cache.stats();
        assert_eq!((stats.trees, stats.images), (0, 0));
    }

    #[test]
    fn a_cached_preview_is_found_with_no_render() {
        let cache = PreviewCache::default();
        let prepared = cache.prepare(job(&cache, "poster", 1.0)).unwrap();
        assert!(cache.cached(&prepared).is_none());
        let bytes = cache.render(prepared).unwrap();
        let again = cache.prepare(job(&cache, "poster", 1.0)).unwrap();
        assert_eq!(cache.cached(&again), Some(bytes));
        assert_eq!(cache.stats().renders, 1);
        assert_eq!(cache.permits().available_permits(), PREVIEW_RENDER_PERMITS);
    }

    fn canvas(width: f64, height: f64) -> Document {
        let mut ids = assemblash_core::ids::SequentialIdSource::new();
        Document::new(&mut ids, width, height)
    }

    #[test]
    fn the_whole_canvas_has_a_side_limit_and_a_pixel_limit() {
        // The side: 16384 pixels is the largest.
        assert!(check_canvas(4.0, &canvas(4096.0, 10.0)).is_ok());
        assert!(check_canvas(4.0, &canvas(10.0, 4096.0)).is_ok());
        assert!(check_canvas(1.0, &canvas(16384.0, 10.0)).is_ok());
        // The pixels: 128 000 000 is the most.
        assert!(check_canvas(1.0, &canvas(16000.0, 8000.0)).is_ok());
        assert!(check_canvas(2.0, &canvas(8000.0, 4000.0)).is_ok());
        // The limit is on the output and not on the scale.
        assert!(check_canvas(1000.0, &canvas(10.0, 10.0)).is_ok());

        for (scale, document) in [
            (4.0_f32, canvas(4097.0, 10.0)),
            (4.0, canvas(10.0, 4097.0)),
            (1.0, canvas(16385.0, 10.0)),
            (1.0, canvas(16000.0, 8001.0)),
            (2.0, canvas(8000.0, 4001.0)),
            (20.0, canvas(4000.0, 4000.0)),
            (f32::MAX, canvas(4000.0, 4000.0)),
        ] {
            let refused = check_canvas(scale, &document).unwrap_err();
            assert_eq!(refused.code(), PREVIEW_TOO_LARGE, "scale {scale}");
            assert_eq!(refused.status(), StatusCode::BAD_REQUEST);
        }
    }

    #[test]
    fn a_scale_is_a_finite_number_above_zero() {
        assert!(check_scale(0.001).is_ok());
        assert!(check_scale(33.0).is_ok());
        for scale in [
            0.0_f32,
            -0.0,
            -2.0,
            f32::NAN,
            f32::INFINITY,
            f32::NEG_INFINITY,
        ] {
            let refused = check_scale(scale).unwrap_err();
            assert_eq!(refused.code(), "badRequest", "scale {scale}");
            assert_eq!(refused.status(), StatusCode::BAD_REQUEST);
            let refused = check_canvas(scale, &canvas(100.0, 100.0)).unwrap_err();
            assert_eq!(refused.code(), "badRequest", "scale {scale}");
        }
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
