import type { Metadata } from "next";
import { PageBand } from "@/components/chrome/PageBand";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { Partners } from "@/components/contact/Partners";
import { ReachUs } from "@/components/contact/ReachUs";
import { SocialLinks } from "@/components/contact/SocialLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPartners, getProducts, getSite, telHref, whatsappHref } from "@/lib/content";
import { breadcrumbLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  path: "/contact",
  title: "Contact us",
  description: "Send Oceania Fertilizers a message as a farmer, agent or distributor, find a partner near you, or reach the team directly.",
});

const CRUMBS = [
  { name: "Home", href: "/" },
  { name: "Contact us", href: "/contact" },
];

/** The skeleton's contact page: the message form beside the direct contacts, then the partner map. */
export default function ContactPage() {
  const site = getSite();
  const contacts = site.contacts;
  const products = getProducts().map(({ slug, name }) => ({ slug, name }));
  const fallback = {
    call: telHref(contacts?.phone) ?? undefined,
    whatsapp: whatsappHref(contacts?.whatsapp, "Hello Oceania") ?? undefined,
  };
  const social = Object.values(site.social).some(Boolean);

  return (
    <>
      <PageBand id="contact-title" title="Contact us" sentence="Partnering with farmers & agents across Pan-India" crumbs={CRUMBS} />
      <section className="section section--s tone-paper">
        <div className="container contact__grid">
          <EnquiryForm products={products} fallback={fallback} />
          {(contacts || social) && (
            <div className="contact__aside">
              {contacts && <ReachUs contacts={contacts} />}
              <SocialLinks social={site.social} />
            </div>
          )}
        </div>
      </section>
      <Partners partners={getPartners()} />
      <JsonLd data={breadcrumbLd(CRUMBS)} />
    </>
  );
}
