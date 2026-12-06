import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Disclosure } from "@/components/ui/Disclosure";
import { Heading } from "@/components/ui/Heading";
import { Icon, ICON_NAMES } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { showSamples } from "@/lib/env";
import { StyleguideDialog } from "./StyleguideDialog";

export const metadata: Metadata = { title: "Design system", robots: { index: false, follow: false } };

const SWATCHES = [
  ["Paper", "--color-paper"],
  ["Paper 2", "--color-paper-2"],
  ["Paper 3", "--color-paper-3"],
  ["Ink", "--color-ink"],
  ["Ink 2", "--color-ink-2"],
  ["Muted", "--color-muted"],
  ["Rule", "--color-rule"],
  ["Rule 2", "--color-rule-2"],
  ["Leaf green", "--color-accent"],
  ["Leaf, pressed", "--color-accent-deep"],
  ["Pale leaf", "--color-accent-2"],
  ["Moss tint", "--tint-moss"],
  ["Wheat tint", "--tint-wheat"],
] as const;

// Review-only: the tokens and controls for client sign-off (Checkpoint A).
export default function StyleguidePage() {
  if (!showSamples()) notFound();

  return (
    <>
      <Section spacing="s" labelledBy="sg-title">
        <Heading level={1} id="sg-title" size="display-s">
          Oceania design system
        </Heading>
        <p className="lead mt-6">Garden&rsquo;s oat paper and Vollkorn heads, with the Oceania brand green as the one signal.</p>
      </Section>

      <Section tone="paper-2" spacing="s" labelledBy="sg-colour">
        <Heading level={2} id="sg-colour">
          Colour
        </Heading>
        <ul className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-7">
          {SWATCHES.map(([name, token]) => (
            <li key={token}>
              <div className="h-24 rounded-card outline -outline-offset-1 outline-rule" style={{ background: `var(${token})` }} />
              <p className="t-label mt-2">{name}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section spacing="m" labelledBy="sg-type">
        <Heading level={2} id="sg-type">
          Type
        </Heading>
        <div className="mt-16 grid gap-10">
          <p className="t-display">Better farming begins with understanding.</p>
          <p className="t-section">Solutions for every stage of growth</p>
          <p className="t-title">Halad Special</p>
          <p className="lead">A biostimulant for crop growth, root development and efficient nutrient use.</p>
          <p className="t-caption">Turmeric at harvest, Kalamnuri, Kharif 2024</p>
        </div>
      </Section>

      <Section tone="paper-2" spacing="s" labelledBy="sg-controls">
        <Heading level={2} id="sg-controls">
          Controls
        </Heading>
        <div className="mt-16 flex flex-wrap items-center gap-4">
          <Button variant="primary" href="/contact">
            Talk to Oceania
          </Button>
          <Button href="/products">Explore products</Button>
          <Button disabled>Not yet</Button>
          <Button variant="primary" loading>
            Sending
          </Button>
          <Button variant="primary" size="sm" href="/contact">
            Enquire
          </Button>
          <TextLink href="/blog/soil-health">Read the soil health guide</TextLink>
          <StyleguideDialog />
        </div>
        <div className="mt-16 max-w-xl">
          <Disclosure summary="Farmer details">
            <p>Village Bori, Hingoli district. Soybean on three acres.</p>
          </Disclosure>
        </div>
      </Section>

      <Section tone="ink" spacing="m" labelledBy="sg-ink">
        <Heading level={2} id="sg-ink">
          Let&rsquo;s understand your farm.
        </Heading>
        <p className="lead mt-6">The green ink band, with pale leaf in the accent&rsquo;s place.</p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button variant="primary" href="/contact">
            Talk to Oceania
          </Button>
          <Button href="/testimonials">Hear from farmers</Button>
          <TextLink href="/about">About Oceania</TextLink>
        </div>
      </Section>

      <Section spacing="m" labelledBy="sg-surfaces">
        <Heading level={2} id="sg-surfaces">
          Bands and icons
        </Heading>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="tone-moss rounded-card p-10">
            <p className="t-title">Moss band</p>
          </div>
          <div className="tone-wheat rounded-card p-10">
            <p className="t-title">Wheat band</p>
          </div>
        </div>
        <ul className="mt-16 flex flex-wrap gap-6 text-ink" aria-label="Icon set">
          {ICON_NAMES.map((name) => (
            <li key={name} className="grid place-items-center">
              <Icon name={name} label={name} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
