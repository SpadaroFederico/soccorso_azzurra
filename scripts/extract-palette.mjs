/**
 * Estrae la palette da logo.jpg (l'originale non viene modificato).
 * Per ogni ruolo del logo campiona una regione e media i pixel che appartengono a quel ruolo,
 * poi stampa i colori dominanti dell'intera immagine. I valori finiscono in src/index.css (@theme).
 *
 *   node scripts/extract-palette.mjs
 */
import sharp from 'sharp';

const { data, info } = await sharp('logo.jpg').raw().toBuffer({ resolveWithObject: true });
const { width, channels } = info;
const hex = (c) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
const px = (x, y) => {
  const i = (y * width + x) * channels;
  return [data[i], data[i + 1], data[i + 2]];
};

/** media dei pixel nella regione che soddisfano il filtro */
function role(name, [x0, y0, x1, y1], keep) {
  const acc = [0, 0, 0];
  let n = 0;
  for (let y = y0; y < y1; y++)
    for (let x = x0; x < x1; x++) {
      const c = px(x, y);
      if (keep(c)) {
        acc[0] += c[0];
        acc[1] += c[1];
        acc[2] += c[2];
        n++;
      }
    }
  return { ruolo: name, hex: n ? hex(acc.map((v) => v / n)) : '-', pixel: n };
}

const lum = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
console.table([
  role('Lettering "SOCCORSO AZZURRA" (arco superiore)', [60, 60, 800, 330], (c) => c[2] > c[0] + 40 && lum(c) < 80 && (c[1] < 90)),
  role('Stella della vita, parte bassa (navy)', [380, 480, 480, 600], (c) => c[2] > c[0] + 25 && lum(c) < 75),
  role('Stella della vita, punta alta (sfumatura chiara)', [400, 190, 480, 240], (c) => c[2] > c[0] + 40 && lum(c) > 110),
  role('Fascia inferiore (azzurro)', [80, 440, 200, 520], (c) => c[2] > 170 && c[0] < 120),
  role('Fascia inferiore, base (blu medio)', [300, 700, 560, 790], (c) => c[2] > c[0] + 40 && lum(c) > 60 && lum(c) < 120),
  role('Tracciato ECG (ambra)', [300, 250, 560, 520], (c) => c[0] > 180 && c[2] < 90),
  role('Cornice superiore (arancio)', [0, 0, width, 14], (c) => c[0] > 150 && c[2] < 80),
  role('Fondo del cerchio (bianco)', [300, 120, 560, 180], (c) => lum(c) > 240),
]);

// colori dominanti dell'intera immagine (quantizzazione semplice)
const small = await sharp('logo.jpg').resize(200, 200, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true });
const buckets = new Map();
for (let i = 0; i < small.data.length; i += small.info.channels) {
  const c = [small.data[i], small.data[i + 1], small.data[i + 2]];
  const key = c.map((v) => Math.round(v / 16)).join(',');
  const e = buckets.get(key) || { n: 0, s: [0, 0, 0] };
  e.n++;
  e.s = e.s.map((v, k) => v + c[k]);
  buckets.set(key, e);
}
console.log('\nDominanti (% dell\'immagine):');
[...buckets.values()]
  .sort((a, b) => b.n - a.n)
  .slice(0, 10)
  .forEach((e) => console.log(`  ${hex(e.s.map((v) => v / e.n))}  ${((e.n / 40000) * 100).toFixed(1)}%`));
