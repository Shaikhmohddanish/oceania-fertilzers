import { FarmForm } from "@/components/contact/FarmForm";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { SiteSettings } from "@/content/types";
import { mailHref, telHref, whatsappHref } from "@/lib/content";

const WHATSAPP_TEXT = "Hello Oceania, I would like to talk about my farm.";

/**
 * The testimonials page's closing band (the skeleton's last section): the
 * invitation and Oceania's contacts beside the farm form. Contacts show only
 * once verified (masked on review builds); the WhatsApp actions only for a
 * real number or channel. The newsletter is the footer's, directly below.
 */
export function CtaBand({ site }: { site: SiteSettings }) {
  const contacts = site.contacts;
  const call = telHref(contacts?.phone);
  const whatsapp = whatsappHref(contacts?.whatsapp, WHATSAPP_TEXT);
  const mail = mailHref(contacts?.email);
  return (
    <section className="section cta-band tone-moss" aria-labelledby="cta-title">
      <div className="container cta-band__grid">
        <div className="cta-band__intro">
          <h2 id="cta-title" className="t-section">
            {"Let's understand your farm."}
          </h2>
          <p className="lead">{"Tell us about your crop and what you're trying to achieve. Our team will get in touch with you."}</p>
          {contacts && (
            <ul className="cta-band__contacts">
              <li>
                <Icon name="phone" size={20} />
                {call ? (
                  <a href={call} className="link">
                    {contacts.phone}
                  </a>
                ) : (
                  <span>{contacts.phone}</span>
                )}
                <span className="cta-band__note">Call or WhatsApp</span>
              </li>
              <li>
                <Icon name="mail" size={20} />
                {mail ? (
                  <a href={mail} className="link">
                    {contacts.email}
                  </a>
                ) : (
                  <span>{contacts.email}</span>
                )}
              </li>
              <li>
                <Icon name="map-pin" size={20} />
                <span>{contacts.address}</span>
              </li>
            </ul>
          )}
          {(whatsapp || site.whatsappChannelUrl) && (
            <div className="cta-band__links">
              {whatsapp && <Button href={whatsapp}>Continue on WhatsApp</Button>}
              {site.whatsappChannelUrl && <Button href={site.whatsappChannelUrl}>Join our WhatsApp channel</Button>}
            </div>
          )}
        </div>
        <FarmForm fallback={{ call: call ?? undefined, whatsapp: whatsapp ?? undefined }} />
      </div>
    </section>
  );
}
