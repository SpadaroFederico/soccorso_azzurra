import { PLACES } from '../data/hospitals';
import { ITALY, projectItaly } from '../data/territory-map';
import { cn } from '../lib/cn';

/**
 * Carta della copertura (cliente, 14/11/2026: niente tratte verso poche città, il servizio è ovunque).
 * L'Italia per regioni (confini ISTAT, Web Mercator, scripts/build-map.mjs) con la Puglia in evidenza e Grottaglie come sede.
 * All'ingresso in vista le regioni si accendono dalla più vicina alla più lontana dalla sede (.map-cover dentro un Reveal,
 * ritardo dalla distanza); dalla sede partono onde circolari che coprono il Paese (.map-wave). "Estero" oltre le Alpi.
 * Etichette in HTML sopra l'SVG, in percentuale: leggibili a ogni larghezza. Con movimento ridotto è tutto fermo e acceso.
 */
const pct = ([x, y]: [number, number]) => ({ left: `${(x / ITALY.width) * 100}%`, top: `${(y / ITALY.height) * 100}%` });
const shadow = '[text-shadow:0_1px_8px_rgb(11_28_69/0.95)]';

export function TerritoryMap({ className }: { className?: string }) {
  const base = PLACES.find((p) => p.base)!;
  const b = projectItaly(base.lon, base.lat);
  const origin = { transformOrigin: `${b[0]}px ${b[1]}px` };
  return (
    <figure className={cn('relative overflow-hidden bg-[#0c2250]', className)} style={{ aspectRatio: `${ITALY.width} / ${ITALY.height}` }}>
      <svg viewBox={`0 0 ${ITALY.width} ${ITALY.height}`} className="absolute inset-0 size-full" aria-hidden="true" focusable="false">
        <defs>
          <pattern id="mare" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="8" cy="8" r="1.2" fill="#ecf3f8" fillOpacity="0.1" />
          </pattern>
        </defs>
        <rect width={ITALY.width} height={ITALY.height} fill="url(#mare)" />

        {/* cerchi di distanza dalla sede, fermi */}
        {[180, 380, 600, 840].map((r) => (
          <circle key={r} cx={b[0]} cy={b[1]} r={r} fill="none" stroke="#ecf3f8" strokeOpacity={0.08} strokeWidth={2} strokeDasharray="3 10" />
        ))}

        {ITALY.regions.map((r) => (
          <path
            key={r.name}
            d={r.d}
            fill="#24508f"
            stroke="#ecf3f8"
            strokeOpacity={0.3}
            strokeWidth={1.5}
            strokeLinejoin="round"
            className="map-cover"
            style={{ ['--rd' as string]: `${300 + r.dist * 1.6}ms` }}
          />
        ))}
        <path d={ITALY.puglia} fill="#3a84ca" stroke="#c1e3fc" strokeWidth={2.5} strokeLinejoin="round" className="map-cover" style={{ ['--rd' as string]: '150ms' }} />

        {/* onde che partono dalla sede */}
        <circle cx={b[0]} cy={b[1]} r={900} fill="none" stroke="#f8a94d" strokeWidth={3} className="map-wave" style={origin} />
        <circle cx={b[0]} cy={b[1]} r={900} fill="none" stroke="#f8a94d" strokeWidth={3} className="map-wave map-wave-2" style={origin} />

        <circle cx={b[0]} cy={b[1]} r={26} fill="#f1840b" fillOpacity={0.3} className="map-pulse" style={origin} />
        <circle cx={b[0]} cy={b[1]} r={12} fill="#f1840b" stroke="#f9fcff" strokeWidth={4} />
      </svg>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 rounded-full bg-deep/80 px-3 py-1 text-[0.6875rem] leading-4 font-semibold text-amber-soft ring-1 ring-amber-soft/40 sm:top-4 sm:text-xs"
      >
        Anche all’estero
      </span>

      <span
        aria-hidden="true"
        className={cn('pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-center font-display text-base leading-none font-black tracking-wide text-snow/90 uppercase [font-stretch:115%] sm:text-2xl', shadow)}
        style={pct(projectItaly(12.1, 43.15))}
      >
        Tutta Italia
      </span>
      <span
        aria-hidden="true"
        className={cn('pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-xs font-bold tracking-[0.12em] text-snow uppercase sm:text-sm', shadow)}
        style={pct(projectItaly(15.85, 41.5))}
      >
        Puglia
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute -translate-x-[calc(100%+0.75rem)] -translate-y-1/2 text-right leading-tight" style={pct(b)}>
        <span className={cn('block text-sm font-bold whitespace-nowrap text-snow sm:text-lg', shadow)}>Grottaglie</span>
        <span className={cn('block text-[0.6875rem] whitespace-nowrap text-amber-soft sm:text-xs', shadow)}>La sede</span>
      </span>

      {/* attribuzione obbligatoria (CC BY 4.0), discreta come nelle mappe online */}
      <small className="absolute right-2 bottom-1.5 rounded bg-deep/70 px-1.5 text-[0.5625rem] leading-4 text-frost/75 sm:right-3 sm:bottom-2 sm:text-[0.625rem]">
        © ISTAT, openpolis, OpenStreetMap
      </small>

      <figcaption className="sr-only">
        Carta d’Italia: la sede di Soccorso Azzurra è a Grottaglie, in Puglia. Il servizio copre tutte le regioni italiane e l’estero.
      </figcaption>
    </figure>
  );
}
