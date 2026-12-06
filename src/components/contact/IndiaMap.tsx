import { indiaOutline } from "@/content/geo/india-outline";
import type { Partner } from "@/content/types";

/** A point on the map: a linear fit of latitude and longitude to the outline's box. */
export function project(lat: number, lng: number): { x: number; y: number } {
  const { bounds, kx, width } = indiaOutline;
  const scale = width / ((bounds.maxLng - bounds.minLng) * kx);
  return { x: (lng - bounds.minLng) * kx * scale, y: (bounds.maxLat - lat) * scale };
}

type Hq = { lat: number; lng: number; label: string };

/**
 * India drawn to its official boundary, with Oceania's partner towns
 * pinned (filled for distributors, rings for agents) and, on About, the
 * head office named. One labelled image: hovering a pin names its town,
 * and every town is also listed as text beside the map.
 */
export function IndiaMap({ partners = [], hq, tone = "light", label }: { partners?: Partner[]; hq?: Hq; tone?: "light" | "muted"; label: string }) {
  const office = hq && project(hq.lat, hq.lng);
  return (
    <svg className={`india-map india-map--${tone}`} viewBox={`0 0 ${indiaOutline.width} ${indiaOutline.height}`} role="img" aria-label={label}>
      <path className="india-map__land" d={indiaOutline.path} />
      {partners.map((partner) => {
        const { x, y } = project(partner.lat, partner.lng);
        return (
          <g key={`${partner.town}-${partner.type}`} className="india-map__pin" data-type={partner.type}>
            <title>{`${partner.town}, ${partner.type}`}</title>
            <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r={13} />
          </g>
        );
      })}
      {hq && office && (
        <g className="india-map__hq">
          <circle cx={office.x.toFixed(1)} cy={office.y.toFixed(1)} r={18} />
          <text x={(office.x + 30).toFixed(1)} y={(office.y + 12).toFixed(1)}>
            {hq.label}
          </text>
        </g>
      )}
    </svg>
  );
}
