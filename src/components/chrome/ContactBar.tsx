import { CallbackButton } from "@/components/contact/CallbackButton";
import { Icon } from "@/components/ui/Icon";
import type { SiteSettings } from "@/content/types";
import { telHref, whatsappHref } from "@/lib/content";

/**
 * Phones only: a way to reach Oceania from every page, held at the bottom of
 * the screen where a thumb rests (the proposal's "visible contact"). A
 * callback always; call and WhatsApp once the numbers are confirmed real.
 * Desktops have the header's "Contact us" instead.
 */
export function ContactBar({ site }: { site: SiteSettings }) {
  const call = telHref(site.contacts?.phone);
  const whatsapp = whatsappHref(site.contacts?.whatsapp, "Hello Oceania, I have a question about my farm.");

  return (
    <aside className="contact-bar" aria-label="Talk to Oceania">
      {call && (
        <a href={call} className="contact-bar__icon" aria-label="Call Oceania">
          <Icon name="phone" size={20} />
        </a>
      )}
      {whatsapp && (
        <a href={whatsapp} className="contact-bar__icon" aria-label="Message Oceania on WhatsApp" rel="noopener">
          <Icon name="message-circle" size={20} />
        </a>
      )}
      <CallbackButton
        label="Request a callback"
        title="Request a callback"
        fallbackHref="/contact"
        fallback={{ call: call ?? undefined, whatsapp: whatsapp ?? undefined }}
        variant="primary"
        className="contact-bar__callback"
      />
    </aside>
  );
}
