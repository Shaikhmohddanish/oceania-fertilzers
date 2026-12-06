import type { Metadata } from "next";
import { ContactBand } from "@/components/about/ContactBand";
import { Mission } from "@/components/about/Mission";
import { Statement } from "@/components/about/Statement";
import { Story } from "@/components/about/Story";
import { TeamGrid } from "@/components/about/TeamGrid";
import { Timeline } from "@/components/about/Timeline";
import { JsonLd } from "@/components/seo/JsonLd";
import { about } from "@/content/about";
import { getSite, getTeam, getTimeline } from "@/lib/content";
import { breadcrumbLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  path: "/about",
  title: "About us",
  description: "Why Oceania Fertilizers exists: better farming begins with better understanding of soil, crop, water and season.",
});

const CRUMBS = [
  { name: "Home", href: "/" },
  { name: "About us", href: "/about" },
];

/** The skeleton's About page, after secfi.com/our-story: statement, banner, mission, story, milestones, team, contact. */
export default function AboutPage() {
  const timeline = getTimeline();
  const team = getTeam();
  return (
    <>
      <Statement title={about.statement} sentence={about.sentence} image={about.banner} />
      <Mission {...about.mission} />
      <Story {...about.story} />
      {timeline.length > 0 && (
        <section id="timeline" className="section tone-paper-2" aria-labelledby="timeline-title">
          <div className="container">
            <h2 id="timeline-title" className="t-section section-head">
              Our journey
            </h2>
            <Timeline events={timeline} />
          </div>
        </section>
      )}
      {team.length > 0 && (
        <section id="team" className="section tone-paper" aria-labelledby="team-title">
          <div className="container team__grid">
            <div className="team__head">
              <h2 id="team-title" className="t-section">
                The people behind Oceania
              </h2>
              <p className="lead">Choose the + on a portrait to read more.</p>
            </div>
            <TeamGrid members={team} />
          </div>
        </section>
      )}
      <ContactBand site={getSite()} />
      <JsonLd data={breadcrumbLd(CRUMBS)} />
    </>
  );
}
