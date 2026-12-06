import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { Contacts } from "@/content/types";
import { mailHref, telHref, whatsappHref } from "@/lib/content";
import { SupportLines } from "./SupportLines";

/** The skeleton's "Reach us directly": address, mobile and email, then the support lines. Links only for real details. */
export function ReachUs({ contacts }: { contacts: Contacts }) {
  const call = telHref(contacts.phone);
  const mail = mailHref(contacts.email);
  const whatsapp = whatsappHref(contacts.whatsapp, "Hello Oceania");
  return (
    <section className="reach-us" aria-labelledby="reach-title">
      <h2 id="reach-title" className="t-section">
        Reach us directly
      </h2>
      <dl className="reach-us__list">
        <div className="reach-us__row">
          <dt>
            <Icon name="map-pin" size={20} />
            Company address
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
            <Icon name="phone" size={20} />
            Mobile number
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
      </dl>
      {whatsapp && <Button href={whatsapp}>Continue on WhatsApp</Button>}
      <SupportLines lines={contacts.support} />
    </section>
  );
}
