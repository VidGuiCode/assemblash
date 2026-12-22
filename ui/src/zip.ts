/**
 * One ZIP file from files that are already compressed.
 *
 * Image files do not become smaller in a ZIP, so each one is stored as it
 * is. The same files give the same ZIP: the entries have a fixed date.
 */

export interface ZipEntry {
  /** A file name in ASCII, without folders. */
  name: string;
  data: Blob;
}

/** The largest size of a ZIP without the ZIP64 records. */
export const MAX_ZIP_BYTES = 0xffff_ffff;
const MAX_ZIP_ENTRIES = 0xffff;
/** 1 January 1980, the first date that a ZIP can hold. */
const DOS_DATE = 0x0021;
const LOCAL_HEADER = 30;
const CENTRAL_HEADER = 46;

const TABLE = Uint32Array.from({ length: 256 }, (_, index) => {
  let value = index;
  for (let bit = 0; bit < 8; bit += 1) value = value & 1 ? (value >>> 1) ^ 0xedb8_8320 : value >>> 1;
  return value >>> 0;
});

/** The CRC-32 checksum that a ZIP entry holds. */
export function crc32(bytes: Uint8Array): number {
  let value = 0xffff_ffff;
  for (let index = 0; index < bytes.length; index += 1) {
    value = TABLE[(value ^ bytes[index]!) & 0xff]! ^ (value >>> 8);
  }
  return (value ^ 0xffff_ffff) >>> 0;
}

/** The size of the ZIP that [`zipOf`] makes. */
export function zipSize(entries: readonly ZipEntry[]): number {
  return entries.reduce(
    (total, entry) => total + LOCAL_HEADER + CENTRAL_HEADER + 2 * entry.name.length + entry.data.size,
    22,
  );
}

/** Makes the ZIP. Refuses more data than a ZIP without ZIP64 can hold. */
export async function zipOf(entries: readonly ZipEntry[]): Promise<Blob> {
  if (zipSize(entries) > MAX_ZIP_BYTES || entries.length > MAX_ZIP_ENTRIES) {
    throw new RangeError("the files are too large for one ZIP");
  }
  const parts: BlobPart[] = [];
  const central: BlobPart[] = [];
  let offset = 0;
  let centralSize = 0;
  for (const entry of entries) {
    const name = new TextEncoder().encode(entry.name);
    // One file at a time is in memory for its checksum.
    const crc = crc32(new Uint8Array(await entry.data.arrayBuffer()));
    // The fields that both headers have, from "version needed" on.
    const common = (view: DataView, at: number): void => {
      view.setUint16(at, 20, true);
      view.setUint16(at + 8, DOS_DATE, true);
      view.setUint32(at + 10, crc, true);
      view.setUint32(at + 14, entry.data.size, true);
      view.setUint32(at + 18, entry.data.size, true);
      view.setUint16(at + 22, name.length, true);
    };
    const local = new DataView(new ArrayBuffer(LOCAL_HEADER));
    local.setUint32(0, 0x0403_4b50, true);
    common(local, 4);
    parts.push(local.buffer, name, entry.data);
    const record = new DataView(new ArrayBuffer(CENTRAL_HEADER));
    record.setUint32(0, 0x0201_4b50, true);
    record.setUint16(4, 20, true);
    common(record, 6);
    record.setUint32(42, offset, true);
    central.push(record.buffer, name);
    offset += LOCAL_HEADER + name.length + entry.data.size;
    centralSize += CENTRAL_HEADER + name.length;
  }
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x0605_4b50, true);
  end.setUint16(8, entries.length, true);
  end.setUint16(10, entries.length, true);
  end.setUint32(12, centralSize, true);
  end.setUint32(16, offset, true);
  return new Blob([...parts, ...central, end.buffer], { type: "application/zip" });
}
