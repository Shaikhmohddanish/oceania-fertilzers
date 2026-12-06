import { CallbackButton } from "@/components/contact/CallbackButton";
import type { EnquiryFallback } from "@/components/contact/use-enquiry-form";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import type { Offer, OffersSection } from "@/content/types";

/**
 * "Where would you like to start?", straight after the hero: the client's
 * confirmed offers as a short list of choices, each with one way in (a page,
 * or a callback with its choice made). The farmer videos join once a real
 * video exists, so the link never lands on an empty section.
 */
export function Offers({ section, items, hasVideos, fallback }: { section: OffersSection; items: Offer[]; hasVideos: boolean; fallback?: EnquiryFallback }) {
  const shown = items.filter((offer) => offer.id !== "videos" || hasVideos);

  return (
    <section className="section tone-paper-2 offers" aria-labelledby="offers-title">
      <div className="container offers__grid">
        <h2 id="offers-title" className="t-section">
          {section.title}
        </h2>
        <ul className="offers__list">
          {shown.map((offer) => (
            <li key={offer.id} className="offer">
              <Icon name={offer.icon as IconName} size={24} className="offer__icon" />
              <div className="offer__body">
                <h3 className="offer__title">{offer.title}</h3>
                <p className="offer__text">{offer.text}</p>
              </div>
              {"href" in offer.action ? (
                <Button href={offer.action.href} size="sm" className="offer__action">
                  {offer.action.label}
                </Button>
              ) : (
                <CallbackButton
                  label={offer.action.label}
                  title={offer.action.title}
                  interest={offer.action.interest}
                  fallbackHref="/contact"
                  fallback={fallback}
                  size="sm"
                  className="offer__action"
                />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
