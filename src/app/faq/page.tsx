import type { Metadata } from "next";
import { PageBand } from "@/components/chrome/PageBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Disclosure } from "@/components/ui/Disclosure";
import { TextLink } from "@/components/ui/TextLink";
import { faqs } from "@/content/faq";
import { breadcrumbLd, faqPageLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  path: "/faq",
  title: "Frequently asked questions",
  description: "Answers about Oceania Fertilizers' products, where to buy them, becoming a partner, and how we handle your details.",
});

const CRUMBS = [
  { name: "Home", href: "/" },
  { name: "FAQs", href: "/faq" },
];

/** Each question folds open on its answer; the page closes on a way to ask anything else. */
export default function FaqPage() {
  return (
    <>
      <PageBand id="faq-title" title="Frequently asked questions" sentence="Quick answers about our products, our partners and how to reach us." crumbs={CRUMBS} tone="paper-2" />
      <section className="section section--s tone-paper" aria-labelledby="faq-title">
        <div className="container faq">
          <div className="faq__list">
            {faqs.map((faq) => (
              <Disclosure key={faq.question} summary={faq.question} className="faq__item">
                <p className="faq__answer">{faq.answer}</p>
                {faq.link && <TextLink href={faq.link.href}>{faq.link.label}</TextLink>}
              </Disclosure>
            ))}
          </div>
          <div className="faq__more">
            <p className="t-title">Still have a question?</p>
            <p>Our team responds within 24 to 48 hours.</p>
            <Button variant="primary" href="/contact">
              Send us a message
            </Button>
          </div>
        </div>
      </section>
      <JsonLd data={faqPageLd(faqs)} />
      <JsonLd data={breadcrumbLd(CRUMBS)} />
    </>
  );
}
