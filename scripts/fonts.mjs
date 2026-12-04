/**
 * Sottoinsiemi dei font del design (Figma): solo caratteri latini/italiani.
 *  - Archivo Variable, larghezza 100–125, peso 500–900 (titoli: Black 900, ExtraBold 800, Bold 700, Medium 500)
 *  - Figtree Variable, peso 400–700 (testo, etichette, bottoni)
 *
 *   node scripts/fonts.mjs
 */
import subsetFont from 'subset-font';
import { readFile, writeFile } from 'node:fs/promises';

const CHARS =
  ' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~' +
  'àèéìíòóùúÀÈÉÌÒÙ’‘“”«»–—…·€°ª';

async function subset(src, out, variationAxes) {
  const buf = await readFile(src);
  const res = await subsetFont(buf, CHARS, { targetFormat: 'woff2', variationAxes });
  await writeFile(out, res);
  console.log(`${out}: ${(buf.length / 1024).toFixed(0)} KB -> ${(res.length / 1024).toFixed(0)} KB`);
}

await subset('node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2', 'src/assets/fonts/archivo-display.woff2', {
  wdth: { min: 100, max: 125 },
  wght: { min: 500, max: 900 },
});
await subset('node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2', 'src/assets/fonts/figtree.woff2', {
  wght: { min: 400, max: 700 },
});
