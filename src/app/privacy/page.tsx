import type { Metadata } from "next";
import Link from "next/link";
import { PageBand } from "@/components/chrome/PageBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  path: "/privacy",
  title: "Privacy policy",
  description: "What Oceania Fertilizers collects through this website's forms, why, where it is kept, for how long, and the choices you have.",
});

const CRUMBS = [
  { name: "Home", href: "/" },
  { name: "Privacy policy", href: "/privacy" },
];

// Drafted for the client's approval before launch, retention period included.
export default function PrivacyPage() {
  return (
    <>
      <PageBand id="privacy-title" title="Privacy policy" sentence="What we collect through this website, why, and the choices you have." crumbs={CRUMBS} tone="paper-2" />
      <section className="section section--s tone-paper" aria-labelledby="privacy-title">
        <div className="container">
          <div className="prose">
            <p>
              Last updated <time dateTime="2026-12-06">6 December 2026</time>.
            </p>
            <h2 id="what-we-collect">What we collect</h2>
            <p>We collect only what you choose to send us through this website.</p>
            <ul>
              <li>
                <strong>When you send us a message:</strong> your name, mobile number and whether you are a farmer, agent or distributor, and, if you give them, your email
                address, crop, the product you ask about and your message.
              </li>
              <li>
                <strong>When you tell us about your farm:</strong> your name, village or town and mobile number, and, if you give them, your crop and its area.
              </li>
              <li>
                <strong>When you subscribe to our newsletter:</strong> your email address and your agreement to receive it.
              </li>
            </ul>
            <p>With each form we also note the page you sent it from and the time.</p>
            <h2 id="why">Why we collect it</h2>
            <p>
              To reply to your enquiry, to put you in touch with an agent or distributor near you and, if you subscribed, to send you occasional farming updates. We do
              not sell your details or share them with anyone for their marketing.
            </p>
            <h2 id="where">Where it is kept</h2>
            <p>
              Form entries are saved to a spreadsheet that Oceania Fertilizers controls, and enquiries are also sent to our team by email. Only our team can see them.
            </p>
            <h2 id="how-long">How long we keep it</h2>
            <p>
              Enquiries for as long as we need them to help you, and no longer than two years after we last hear from you. Newsletter details until you unsubscribe.
            </p>
            <h2 id="your-choices">Your choices</h2>
            <p>
              You can ask us at any time to show you the details we hold about you, to correct them or to delete them, and you can stop our newsletter whenever you like.
              These rights follow India&apos;s Digital Personal Data Protection Act, 2023. <Link href="/contact" className="link">Send us a message</Link> and we will act on
              your request.
            </p>
            <h2 id="cookies">Cookies and other services</h2>
            <p>
              This website sets no tracking or advertising cookies, and its fonts are served from our own site. Videos load from YouTube only after you choose to play
              one; YouTube then applies its own privacy policy.
            </p>
            <h2 id="changes">Changes</h2>
            <p>If we change this policy, we will update it here and change the date at the top.</p>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbLd(CRUMBS)} />
    </>
  );
}
