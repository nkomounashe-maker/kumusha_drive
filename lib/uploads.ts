import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { slugify } from "@/lib/admin";

const MAX_BYTES = 8 * 1024 * 1024;
const TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export async function saveFleetImage(file: File, slugHint: string) {
  const ext = TYPES[file.type];
  if (!ext) {
    throw new Error("Please upload a JPG, PNG, WebP, or GIF image.");
  }
  if (file.size > MAX_BYTES) {
    throw new Error("Image must be under 8 MB.");
  }

  const base = slugify(slugHint || "vehicle") || "vehicle";
  const name = `${base}-${Date.now()}.${ext}`;
  const dir = path.join(process.cwd(), "public", "images", "fleet");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return `/images/fleet/${name}`;
}
