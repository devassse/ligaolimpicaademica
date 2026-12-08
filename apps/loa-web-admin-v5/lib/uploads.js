import { promises as fs } from "node:fs";
import path from "node:path";
import sharp from "sharp";

export const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(process.cwd(), "uploads");
export const EXT = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const originalPath = (id, mime) => path.join(UPLOAD_DIR, `${id}.${EXT[mime]}`);
export const thumbPath = (id) => path.join(UPLOAD_DIR, `${id}.thumb.jpg`);

/** Grava o original e uma miniatura (400px, já rodada pelo EXIF). Lança erro se a imagem não for descodificável. */
export async function saveImage(id, mime, buf) {
  const thumb = await sharp(buf).rotate().resize({ width: 400, withoutEnlargement: true }).jpeg({ quality: 78 }).toBuffer();
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.writeFile(originalPath(id, mime), buf, { flag: "wx" });
  await fs.writeFile(thumbPath(id), thumb, { flag: "wx" });
}

export async function removeImage(id, mime) {
  await Promise.all([originalPath(id, mime), thumbPath(id)].map((p) => fs.rm(p, { force: true })));
}
