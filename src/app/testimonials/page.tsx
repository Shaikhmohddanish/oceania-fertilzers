import type { Metadata } from "next";
import { VideoSlider } from "@/components/home/VideoSlider";
import { JsonLd } from "@/components/seo/JsonLd";
import { CampaignHero } from "@/components/testimonials/CampaignHero";
import { CtaBand } from "@/components/testimonials/CtaBand";
import { FieldResults } from "@/components/testimonials/FieldResults";
import { campaign } from "@/content/testimonials";
import { getProduct, getResults, getSite, getStories } from "@/lib/content";
import { breadcrumbLd, videosLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  path: "/testimonials",
  title: "Farmer's testimonials",
  description: "Before and after results from farmers' own fields, their stories in their own words, and a way to tell Oceania about your farm.",
});

const CRUMBS = [
  { name: "Home", href: "/" },
  { name: "Farmer's testimonials", href: "/testimonials" },
];

/** The skeleton's testimonials page: the campaign, results from the field, the videos, then the farm form. */
export default function TestimonialsPage() {
  const product = getProduct(campaign.product);
  const stories = getStories();
  return (
    <>
      {product && <CampaignHero campaign={campaign} product={product} crumbs={CRUMBS} />}
      <FieldResults results={getResults()} />
      {stories.length > 0 && <VideoSlider title="Testimonial videos" stories={stories} />}
      <CtaBand site={getSite()} />
      <JsonLd data={breadcrumbLd(CRUMBS)} />
      {videosLd(stories).map((video) => (
        <JsonLd key={video.embedUrl} data={video} />
      ))}
    </>
  );
}
