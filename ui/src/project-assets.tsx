// The grid of the images that the open project already holds.
//
// The document lists the assets. No endpoint serves the bytes of an asset, so
// a thumbnail is a small preview of one layer that draws the asset. An asset
// that no layer draws shows a file icon.

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button, Text } from "@mantine/core";

import * as api from "./api.js";
import { formatNumber, t } from "./i18n.js";
import type { Asset, Document } from "./api.js";
import { useLocaleRevision } from "./mantine-root.js";

interface Snapshot {
  project: string | null;
  document: Document | null;
}

let snapshot: Snapshot = { project: null, document: null };
const listeners = new Set<() => void>();
let insertAsset: ((asset: Asset) => void) | null = null;

/** Give the grid the open project and its document. `null` shows no asset. */
export function setProjectAssets(project: string | null, document: Document | null): void {
  if (snapshot.project === project && snapshot.document === document) return;
  snapshot = { project, document };
  for (const listener of listeners) listener();
}

/** Connect a thumbnail click to the editor's create operation. */
export function setAssetInsertHandler(handler: (asset: Asset) => void): void {
  insertAsset = handler;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The longest side of a thumbnail, in pixels. Sharp at two device pixels. */
const THUMBNAIL_SIDE = 192;

/**
 * The words that name an asset: its format and its pixel size.
 *
 * The stored file name is the content hash, so it tells a person nothing.
 */
export function assetLabel(asset: Asset): string {
  const format = (asset.mediaType.split("/")[1] ?? "").replace(/\+.*$/u, "").toUpperCase();
  const size = asset.width && asset.height
    ? `${formatNumber(Math.round(asset.width))} × ${formatNumber(Math.round(asset.height))}`
    : "";
  return [format, size].filter(Boolean).join(" · ");
}

/**
 * The preview request that shows one asset, or `null` when no layer fits.
 *
 * A layer fits when it is at the root, has no rotation, and lies on the
 * canvas. The region is the part of the layer box that is on the canvas.
 */
export function thumbnailUrl(project: string, document: Document, asset: Asset): string | null {
  const canvas = document.canvas;
  for (const layer of api.layersOf(document)) {
    const drawn = layer as { type?: string; asset?: string; visible?: boolean };
    if ((drawn.type !== "image" && drawn.type !== "svg") || drawn.asset !== asset.id) continue;
    if (drawn.visible === false) continue;
    const box = layer.transform as { x: number; y: number; width: number; height: number; rotation?: number };
    if (box.rotation) continue;
    const x = Math.max(0, Math.floor(box.x));
    const y = Math.max(0, Math.floor(box.y));
    const w = Math.min(Math.floor(canvas.width), Math.ceil(box.x + box.width)) - x;
    const h = Math.min(Math.floor(canvas.height), Math.ceil(box.y + box.height)) - y;
    if (w < 1 || h < 1) continue;
    const scale = Math.min(1, THUMBNAIL_SIDE / Math.max(w, h));
    return api.pngUrl(project, api.versionOf(document), Number(scale.toFixed(4)), {
      only: [layer.id],
      region: { x, y, w, h },
      encode: "fast",
    });
  }
  return null;
}

/** The thumbnails that loaded, by project, asset hash and layer placement. */
const loaded = new Map<string, Promise<Blob>>();

function thumbnailBlob(key: string, url: string): Promise<Blob> {
  let pending = loaded.get(key);
  if (!pending) {
    pending = api.fetchBlob(url).catch((error: unknown) => {
      loaded.delete(key);
      throw error;
    });
    loaded.set(key, pending);
    if (loaded.size > 96) {
      const oldest = loaded.keys().next().value;
      if (oldest) loaded.delete(oldest);
    }
  }
  return pending;
}

function Thumbnail({ url, cacheKey, visible }: { url: string | null; cacheKey: string; visible: boolean }) {
  const [src, setSrc] = useState("");
  // The key does not contain the document version. An edit to another layer
  // does not request the thumbnail again.
  const request = useRef(url);
  request.current = url;
  useEffect(() => {
    if (!visible || !request.current) return;
    let active = true;
    let objectUrl = "";
    void thumbnailBlob(cacheKey, request.current).then((blob) => {
      if (!active) return;
      objectUrl = URL.createObjectURL(blob);
      setSrc(objectUrl);
    }).catch(() => {
      if (active) setSrc("");
    });
    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [cacheKey, visible]);
  if (!url) return null;
  return src
    ? <img className="asset-thumb-image" src={src} alt="" aria-hidden="true" decoding="async" />
    : null;
}

/** The "Project assets" group of the Elements drawer. */
export function ProjectAssets() {
  const current = useSyncExternalStore(subscribe, () => snapshot);
  useLocaleRevision();
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  // The thumbnails load only while the grid shows.
  useEffect(() => {
    const node = root.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      setVisible(entries.some((entry) => entry.isIntersecting));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const { project, document } = current;
  const assets = (document?.assets ?? []).filter((asset) => asset.mediaType.startsWith("image/"));
  return (
    <div className="add-group" id="project-assets" ref={root}>
      <Text component="h3" className="add-group-title">{t("assets.projectTitle")}</Text>
      {assets.length === 0 || !project || !document ? (
        <p className="hint asset-empty">{t("assets.empty")}</p>
      ) : (
        <div className="asset-grid">
          {assets.map((asset) => {
            const url = thumbnailUrl(project, document, asset);
            const name = assetLabel(asset);
            const region = url ? new URL(url, window.location.origin).searchParams : null;
            const key = [project, asset.hash, region?.get("only"), region?.get("x"), region?.get("y"), region?.get("w"), region?.get("h")].join("|");
            return (
              <Button
                key={asset.id}
                type="button"
                variant="default"
                className="add-card asset-thumb"
                data-asset={asset.id}
                title={name}
                aria-label={t("assets.insert", { name })}
                onClick={() => insertAsset?.(asset)}
              >
                <span className="asset-thumb-frame">
                  <i className={`ph ${asset.mediaType === "image/svg+xml" ? "ph-vector-two" : "ph-image"}`} aria-hidden="true" />
                  <Thumbnail url={url} cacheKey={key} visible={visible} />
                </span>
                <span className="asset-thumb-name">{name}</span>
              </Button>
            );
          })}
        </div>
      )}
    </div>
  );
}
