import type { Partner } from "@/content/types";
import { IndiaMap } from "./IndiaMap";

const TYPE: Record<Partner["type"], string> = { agent: "Agent", distributor: "Distributor" };

/** Oceania's agents and distributors: the towns as a list beside the map. Nothing until there are partners. */
export function Partners({ partners }: { partners: Partner[] }) {
  if (partners.length === 0) return null;
  const sorted = [...partners].sort((a, b) => a.state.localeCompare(b.state) || a.town.localeCompare(b.town));
  return (
    <section className="section tone-paper-2 partners" aria-labelledby="partners-title">
      <div className="container partners__grid">
        <div className="partners__text">
          <h2 id="partners-title" className="t-section">
            Our partners across India
          </h2>
          <p className="partners__legend">
            <span className="partners__key" data-type="distributor">
              Distributor
            </span>
            <span className="partners__key" data-type="agent">
              Agent
            </span>
          </p>
          <ul className="partners__list">
            {sorted.map((partner) => (
              <li key={`${partner.town}-${partner.type}`} className="partners__item">
                <span className="partners__town">{partner.town}</span>
                <span className="partners__meta">
                  {TYPE[partner.type]}, {partner.state}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="partners__map">
          <IndiaMap partners={partners} label="Map of India with Oceania's partner towns" />
        </div>
      </div>
    </section>
  );
}
