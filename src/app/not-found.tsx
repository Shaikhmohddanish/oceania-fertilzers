import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <Section spacing="l" labelledBy="not-found-title">
      <Heading level={1} id="not-found-title" size="display-s">
        This page is not here
      </Heading>
      <p className="lead mt-6">The link may be old or mistyped. These will take you somewhere useful.</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Button variant="primary" href="/products">
          See our products
        </Button>
        <Button href="/contact">Contact us</Button>
      </div>
    </Section>
  );
}
