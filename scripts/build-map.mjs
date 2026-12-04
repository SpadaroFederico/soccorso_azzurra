/**
 * Genera src/data/territory-map.ts: ITALY, l'Italia per regioni (una path per regione, con la distanza dalla sede
 * per l'animazione di copertura che parte da Grottaglie) e la Puglia a parte, in evidenza.
 * Proiezione Web Mercator (la stessa di Google Maps e OpenStreetMap), semplificazione Douglas-Peucker.
 * Fonte: openpolis/geojson-italy, limiti ISTAT delle regioni (CC BY 4.0).
 *
 *   node scripts/build-map.mjs [regioni.geojson]
 */
import { readFile, writeFile } from 'node:fs/promises';

const BASE = 'https://raw.githubusercontent.com/openpolis/geojson-italy/master/geojson/';
const load = async (local, file) => (local ? JSON.parse(await readFile(local, 'utf8')) : (await fetch(BASE + file)).json());
const regions = await load(process.argv[2], 'limits_IT_regions.geojson');

const rad = (d) => (d * Math.PI) / 180;
const mercY = (lat) => Math.log(Math.tan(Math.PI / 4 + rad(lat) / 2));

/** finestra lon/lat → funzione di proiezione nel viewBox largo W */
function frame(lon, lat, W) {
  const s = W / rad(lon[1] - lon[0]);
  const H = Math.round((mercY(lat[0]) - mercY(lat[1])) * s);
  return { lon, lat, W, H, s, px: (lo, la) => [rad(lo - lon[0]) * s, (mercY(lat[0]) - mercY(la)) * s] };
}

// Douglas-Peucker
function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const [a, b] = [pts[0], pts[pts.length - 1]];
  let max = 0;
  let idx = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y] = pts[i];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const d = Math.abs(dy * x - dx * y + b[0] * a[1] - b[1] * a[0]) / (Math.hypot(dx, dy) || 1);
    if (d > max) [max, idx] = [d, i];
  }
  if (max <= tol) return [a, b];
  return [...simplify(pts.slice(0, idx + 1), tol).slice(0, -1), ...simplify(pts.slice(idx), tol)];
}

const polys = (geometry) => (geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates);

const toPath = (geometry, f, tol) =>
  polys(geometry)
    .flatMap((poly) => poly)
    .map((ring) => {
      // anello chiuso: si semplifica in due metà, altrimenti il segmento di riferimento ha lunghezza zero
      const pts = ring.map(([lo, la]) => f.px(lo, la));
      const mid = Math.floor(pts.length / 2);
      return [...simplify(pts.slice(0, mid + 1), tol).slice(0, -1), ...simplify(pts.slice(mid), tol)];
    })
    .filter((ring) => ring.length > 3)
    .map((ring) => 'M' + ring.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z')
    .join('');

const reg = (name) => regions.features.find((f) => f.properties.reg_name === name);

const IT = frame([6.4, 19.0], [47.3, 36.4], 1000);
const [gx, gy] = IT.px(17.397, 40.535); // Grottaglie, la sede

/** centro del riquadro che contiene la regione (basta per ordinare l'animazione) */
const centre = (geometry) => {
  const pts = polys(geometry)
    .map((p) => p[0])
    .flat()
    .map(([lo, la]) => IT.px(lo, la));
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
};

const italy = {
  regions: regions.features
    .filter((f) => f.properties.reg_name !== 'Puglia')
    .map((f) => {
      const [cx, cy] = centre(f.geometry);
      return { name: f.properties.reg_name, dist: Math.round(Math.hypot(cx - gx, cy - gy)), d: toPath(f.geometry, IT, 2) };
    })
    .sort((a, b) => a.dist - b.dist),
  puglia: toPath(reg('Puglia').geometry, IT, 1.2),
};

const head = (f) => `{ width: ${f.W}, height: ${f.H}, lon: [${f.lon.join(', ')}] as const, lat: [${f.lat.join(', ')}] as const, s: ${f.s.toFixed(4)} }`;
const out = `/**
 * GENERATO da scripts/build-map.mjs: non modificare a mano.
 * Confini ISTAT delle regioni (openpolis/geojson-italy, CC BY 4.0), proiezione Web Mercator
 * (come Google Maps e OpenStreetMap), semplificati. Coordinate in unità del viewBox.
 */
const rad = (d: number) => (d * Math.PI) / 180;
const mercY = (lat: number) => Math.log(Math.tan(Math.PI / 4 + rad(lat) / 2));

interface Frame {
  width: number;
  height: number;
  lon: readonly [number, number];
  lat: readonly [number, number];
  s: number;
}
const projector =
  (f: Frame) =>
  (lon: number, lat: number): [number, number] => [rad(lon - f.lon[0]) * f.s, (mercY(f.lat[0]) - mercY(lat)) * f.s];

export const ITALY = {
  ...${head(IT)},
  /** regioni dalla più vicina alla più lontana dalla sede (dist in unità del viewBox) */
  regions: ${JSON.stringify(italy.regions)} as const,
  puglia: '${italy.puglia}',
};
export const projectItaly = projector(ITALY);
`;
await writeFile('src/data/territory-map.ts', out);
console.log(`territory-map.ts: Italia ${IT.W}x${IT.H}, ${italy.regions.length} regioni + Puglia, ${(out.length / 1024).toFixed(1)} KB`);
