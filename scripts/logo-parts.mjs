/**
 * Ricava dal logo originale (logo.jpg, mai modificato né rinominato) ritagli fedeli per il sito.
 * Nessun ridisegno: sono i pixel del logo.
 *
 * Il JPG non ha trasparenza: il "fondo" è il bianco, più due bande di cornice (arancio in alto,
 * navy in basso) tagliate dall'inquadratura. Lo script:
 *   1. trova la banda di colonne con pixel del badge nella fascia centrale (dove le cornici non arrivano):
 *      è il diametro del cerchio;
 *   2. scende lungo la colonna centrale fino al primo pixel del badge (bordo dell'anello) per il centro;
 *   3. ritaglia il badge circolare con maschera trasparente;
 *   4. genera favicon, apple-touch-icon e icone del manifest.
 *
 *   node scripts/logo-parts.mjs
 */
import sharp from 'sharp';
import path from 'node:path';
import { mkdir } from 'node:fs/promises';

const SRC = path.resolve('logo.jpg');
const OUT = path.resolve('public/img');
await mkdir(OUT, { recursive: true });

const { data, info } = await sharp(SRC).raw().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;
const at = (x, y) => {
  const i = (y * width + x) * channels;
  return [data[i], data[i + 1], data[i + 2]];
};
/** pixel del badge: blu dominante (anello, fascia, lettering, stella) */
const isBadge = ([r, , b]) => b > r + 30 && b > 90;

// 1. diametro: colonne con pixel del badge nella fascia centrale (y 33%–66%), dove le cornici non arrivano
let minx = width,
  maxx = 0;
for (let y = Math.round(height * 0.33); y < Math.round(height * 0.66); y++)
  for (let x = 0; x < width; x++)
    if (isBadge(at(x, y))) {
      if (x < minx) minx = x;
      if (x > maxx) maxx = x;
    }
const r = (maxx - minx + 1) / 2;
const cx = minx + r;
// 2. bordo superiore dell'anello: primo pixel del badge scendendo lungo la colonna centrale
//    (sopra c'è solo la cornice arancio, che non è "badge")
let ringTop = 0;
while (ringTop < height && !isBadge(at(Math.round(cx), ringTop))) ringTop++;
const cy = ringTop + r;
console.log({ diametro: { minx, maxx }, anelloAlto: ringTop, cerchio: { cx, cy, r } });

// 3. badge circolare, con un bordo bianco di 1.5% (l'anello esterno del logo è bianco)
const R = Math.round(r * 1.015);
const left = Math.max(0, Math.round(cx - R));
const topY = Math.max(0, Math.round(cy - R));
const size = Math.min(2 * R, width - left, height - topY);
const mask = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`);
const badge = await sharp(SRC)
  .extract({ left, top: topY, width: size, height: size })
  .composite([{ input: mask, blend: 'dest-in' }])
  .png()
  .toBuffer();

const variants = [
  ['', 720],
  ['-md', 360],
  ['-sm', 192],
  ['-xs', 112],
];
for (const [suffix, w] of variants) {
  await sharp(badge).resize(w, w).webp({ quality: 88, alphaQuality: 95 }).toFile(path.join(OUT, `logo-badge${suffix}.webp`));
}
await sharp(badge).resize(512, 512).png({ compressionLevel: 9 }).toFile(path.join(OUT, 'logo-badge-512.png'));

// 4. icone
await sharp(badge).resize(32, 32).png().toFile('public/favicon-32.png');
await sharp(badge).resize(192, 192).png().toFile('public/icon-192.png');
await sharp(badge).resize(512, 512).png().toFile('public/icon-512.png');
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#ffffff' } })
  .composite([{ input: await sharp(badge).resize(164, 164).toBuffer(), top: 8, left: 8 }])
  .png()
  .toFile('public/apple-touch-icon.png');

console.log(`badge ${size}px -> logo-badge{,-md,-sm,-xs}.webp, favicon, apple-touch-icon, icone manifest`);
