import type { SiteSettings, SocialNetwork } from "@/content/types";

const NETWORKS: [SocialNetwork, string][] = [
  ["whatsapp", "WhatsApp"],
  ["facebook", "Facebook"],
  ["instagram", "Instagram"],
  ["linkedin", "LinkedIn"],
  ["youtube", "YouTube"],
];

/** "Connect with us on social": only the networks the client has given; nothing at all until then. */
export function SocialLinks({ social }: { social: SiteSettings["social"] }) {
  const links = NETWORKS.filter(([network]) => social[network]);
  if (links.length === 0) return null;
  return (
    <section className="social-links" aria-labelledby="social-title">
      <h2 id="social-title" className="t-title">
        Connect with us on social
      </h2>
      <ul className="social-links__list">
        {links.map(([network, label]) => (
          <li key={network}>
            <a href={social[network]} className="btn btn--sm" rel="noopener">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
