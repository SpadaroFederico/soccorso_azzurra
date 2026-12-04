/**
 * Genera versioni WebP e AVIF ottimizzate delle foto in /photos dentro /public/img (con srcset: full, -md, -sm).
 * Gli originali non vengono toccati: restano il riferimento.
 * Oggi non ci sono foto reali dei mezzi: quando arrivano, mettile in /photos con un nome chiaro
 * (es. ambulanza-esterno.jpg) e aggiungi l'asset in src/data/assets.ts.
 *
 *   node scripts/optimize-images.mjs
 */
import { mkdir, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = path.resolve('photos');
const OUT = path.resolve('public/img');
const SIZES = [
  { suffix: '', width: 1600 },
  { suffix: '-md', width: 960 },
  { suffix: '-sm', width: 480 },
];

await mkdir(OUT, { recursive: true });
let files = [];
try {
  files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f));
} catch {
  console.log('Nessuna cartella /photos: nessuna foto da ottimizzare (le foto dei mezzi sono [DA FORNIRE]).');
  process.exit(0);
}
for (const file of files) {
  const slug = path.parse(file).name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const input = path.join(SRC, file);
  const meta = await sharp(input).metadata();
  for (const { suffix, width } of SIZES) {
    const w = Math.min(width, meta.width ?? width);
    await sharp(input).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 80, effort: 5 }).toFile(path.join(OUT, `${slug}${suffix}.webp`));
    await sharp(input).rotate().resize({ width: w, withoutEnlargement: true }).avif({ quality: 55, effort: 5 }).toFile(path.join(OUT, `${slug}${suffix}.avif`));
  }
  const kb = ((await stat(input)).size / 1024).toFixed(0);
  console.log(`${file.padEnd(36)} ${meta.width}x${meta.height} ${kb}KB -> ${slug}{,-md,-sm}.{webp,avif}`);
}
