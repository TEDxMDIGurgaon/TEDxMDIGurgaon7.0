#!/usr/bin/env node
/**
 * Image optimiser: turns any photo into a small, web-ready WebP.
 *
 * Usage:
 *   npm run images -- --out public/img/speakers --size 640x800 path/to/photo.jpg [more files...]
 *
 *   --out      destination folder (created if missing)
 *   --size     WxH  -> crop to exactly W by H (smart crop on the subject)
 *              Wx   -> resize to width W, keep the aspect ratio
 *   --quality  WebP quality, default 78
 *
 * The output file name is the lower-case, hyphenated source name:
 *   "AMIT BONI.jpeg" -> amit-boni.webp
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { basename, extname, join } from 'node:path';

const args = process.argv.slice(2);
const opts = { out: null, size: null, quality: 78 };
const files = [];

for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--out') opts.out = args[++i];
  else if (a === '--size') opts.size = args[++i];
  else if (a === '--quality') opts.quality = Number(args[++i]);
  else files.push(a);
}

if (!opts.out || !opts.size || files.length === 0) {
  console.error('Usage: npm run images -- --out <dir> --size <WxH|Wx> [--quality 78] <files...>');
  process.exit(1);
}

const [w, h] = opts.size.split('x');
const width = Number(w);
const height = h ? Number(h) : null;
if (!width || (h && !height)) {
  console.error(`Invalid --size "${opts.size}". Use 640x800 or 1200x`);
  process.exit(1);
}

const slug = (file) =>
  basename(file, extname(file))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

await mkdir(opts.out, { recursive: true });

let totalIn = 0;
let totalOut = 0;

for (const file of files) {
  const name = `${slug(file)}.webp`;
  const dest = join(opts.out, name);
  const pipeline = sharp(file, { failOn: 'none' }).rotate();
  const resized = height
    ? pipeline.resize(width, height, { fit: 'cover', position: sharp.strategy.attention })
    : pipeline.resize({ width, withoutEnlargement: true });
  const info = await resized.webp({ quality: opts.quality, effort: 5 }).toFile(dest);
  const inSize = (await sharp(file).metadata()).size ?? 0;
  totalIn += inSize;
  totalOut += info.size;
  console.log(`${name.padEnd(34)} ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}

console.log(`\n${files.length} files: ${(totalIn / 1048576).toFixed(1)} MB -> ${(totalOut / 1048576).toFixed(2)} MB`);
