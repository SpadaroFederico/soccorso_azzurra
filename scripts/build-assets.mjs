// Genera le versioni ottimizzate del logo (ritaglio circolare fedele, nessun ridisegno) e le favicon.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
mkdirSync('public/brand', { recursive: true });
// Il cerchio del logo: centro ~(427,425), raggio esterno ~413 px sull'originale 851×851.
const CX = 427.5, CY = 425, R = 412;
const size = Math.round(R * 2);
const left = Math.round(CX - R), top = Math.round(CY - R);
const mask = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`);
const circle = await sharp('logo.jpg')
  .extract({ left, top, width: size, height: Math.min(size, 851 - top) })
  .resize(size, size, { fit: 'cover', position: 'top' })
  .composite([{ input: mask, blend: 'dest-in' }])
  .png().toBuffer();
await sharp(circle).toFile('public/brand/logo-master.png');
for (const w of [96, 160, 240, 320, 480, 640]) {
  await sharp(circle).resize(w, w).webp({ quality: 88 }).toFile(`public/brand/logo-${w}.webp`);
}
await sharp(circle).resize(512, 512).png({ compressionLevel: 9 }).toFile('public/brand/logo-512.png');
// favicon: su fondo bianco tondo (leggibile su tab scure e chiare)
await sharp(circle).resize(32, 32).png().toFile('public/favicon-32.png');
await sharp(circle).resize(192, 192).png().toFile('public/icon-192.png');
await sharp(circle).resize(512, 512).png().toFile('public/icon-512.png');
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#ffffff' } })
  .composite([{ input: await sharp(circle).resize(164, 164).toBuffer(), top: 8, left: 8 }]).png().toFile('public/apple-touch-icon.png');
console.log('asset generati, lato cerchio', size);
