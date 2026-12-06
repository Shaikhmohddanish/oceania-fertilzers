import { IndiaMap } from "@/components/contact/IndiaMap";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { SiteSettings } from "@/content/types";
import { mailHref, telHref } from "@/lib/content";

/**
 * The About page's closing band (secfi's contact block): address, email and
 * phone once verified (masked on review), the head office on the map of
 * India, and the way to send a message, always.
 */
export function ContactBand({ site }: { site: SiteSettings }) {
  const contacts = site.contacts;
  const hq = contacts?.hq;
  const call = telHref(contacts?.phone);
  const mail = mailHref(contacts?.email);
  return (
    <section id="contact" className="section tone-wheat contact-band" aria-labelledby="about-contact-title">
      <div className="container contact-band__grid">
        <div className="contact-band__text">
          <h2 id="about-contact-title" className="t-section">
            Contact us
          </h2>
          <p className="lead">Tell us about your farm, or ask where to find Oceania inputs near you.</p>
          {contacts && (
            <dl className="contact-band__details">
              <div className="reach-us__row">
                <dt>
                  <Icon name="map-pin" size={20} />
                  Address
                </dt>
                <dd>
                  {contacts.address}
                  {contacts.mapsUrl && (
                    <>
                      {" "}
                      <a href={contacts.mapsUrl} className="link" rel="noopener">
                        Get directions
                      </a>
                    </>
                  )}
                </dd>
              </div>
              <div className="reach-us__row">
                <dt>
                  <Icon name="mail" size={20} />
                  Email
                </dt>
                <dd>
                  {mail ? (
                    <a href={mail} className="link">
                      {contacts.email}
                    </a>
                  ) : (
                    contacts.email
                  )}
                </dd>
              </div>
              <div className="reach-us__row">
                <dt>
                  <Icon name="phone" size={20} />
                  Call us
                </dt>
                <dd>
                  {call ? (
                    <a href={call} className="link">
                      {contacts.phone}
                    </a>
                  ) : (
                    contacts.phone
                  )}
                </dd>
              </div>
            </dl>
          )}
          <Button variant="primary" href="/contact">
            Send us a message
          </Button>
        </div>
        {hq && (
          <div className="contact-band__map">
            <IndiaMap hq={{ lat: hq.lat, lng: hq.lng, label: hq.town }} tone="muted" label={`Map of India showing Oceania's head office in ${hq.town}`} />
          </div>
        )}
      </div>
    </section>
  );
}
