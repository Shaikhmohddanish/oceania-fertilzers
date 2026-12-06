import type { Metadata } from "next";
import { AnatomyExplorer } from "@/components/home/anatomy/AnatomyExplorer";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { Offers } from "@/components/home/Offers";
import { Practices } from "@/components/home/Practices";
import { ProductRange } from "@/components/home/ProductRange";
import { VideoSlider } from "@/components/home/VideoSlider";
import { JsonLd } from "@/components/seo/JsonLd";
import { anatomy } from "@/content/anatomy";
import { offers, offersSection, practices, practicesSection, slides, videosTitle } from "@/content/home";
import { getPosts } from "@/lib/blog";
import { getFeaturedProducts, getSite, getStories, telHref, whatsappHref } from "@/lib/content";
import { organizationLd, videosLd, websiteLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  path: "/",
  title: "Let's understand farming together",
  description: "Oceania Fertilizers makes crop inputs and shares the know-how behind them. Order direct, ask for crop advice or request a field visit.",
});

export default function HomePage() {
  const stories = getStories({ home: true });
  const site = getSite();
  const fallback = { call: telHref(site.contacts?.phone) ?? undefined, whatsapp: whatsappHref(site.contacts?.whatsapp) ?? undefined };
  return (
    <>
      <HeroCarousel slides={slides} />
      <Offers section={offersSection} items={offers} hasVideos={getStories().length > 0} fallback={fallback} />
      <ProductRange products={getFeaturedProducts()} />
      <AnatomyExplorer anatomy={anatomy} />
      {stories.length > 0 && <VideoSlider title={videosTitle} stories={stories} />}
      <Practices section={practicesSection} items={practices} posts={getPosts()} />
      <JsonLd data={organizationLd(site)} />
      <JsonLd data={websiteLd()} />
      {videosLd(stories).map((video) => (
        <JsonLd key={video.embedUrl} data={video} />
      ))}
    </>
  );
}
