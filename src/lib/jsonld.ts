import type { Faq, Product, SiteSettings, Story } from "@/content/types";
import { categoryName, mailHref, telHref } from "@/lib/content";
import { youtubeThumb } from "@/lib/youtube";
import { absoluteUrl } from "@/lib/seo";

// Structured data for search engines. Nothing here claims a price, a rating
// or a review: the site sells nothing directly and has no verified reviews.
const CONTEXT = "https://schema.org";
export const BRAND = "Oceania Fertilizers";

export type LinkItem = { name: string; href: string };

export function productLd(product: Product, image?: string) {
  return {
    "@context": CONTEXT,
    "@type": "Product",
    name: product.name,
    description: product.summary,
    brand: { "@type": "Brand", name: BRAND },
    category: categoryName(product.category),
    url: absoluteUrl(`/products/${product.slug}`),
    ...(image ? { image: [image] } : {}),
  };
}

export function breadcrumbLd(items: LinkItem[]) {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: absoluteUrl(item.href) })),
  };
}

export function itemListLd(items: LinkItem[]) {
  return {
    "@context": CONTEXT,
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, url: absoluteUrl(item.href) })),
  };
}

type PostFacts = { slug: string; title: string; description: string; date: string; updated?: string; author: string };

/** A blog post: the organisation is its author until named authors are supplied. */
export function blogPostingLd(post: PostFacts, image?: string) {
  return {
    "@context": CONTEXT,
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: { "@type": post.author === BRAND ? "Organization" : "Person", name: post.author },
    publisher: { "@type": "Organization", name: BRAND },
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    ...(image ? { image: absoluteUrl(image) } : {}),
  };
}

export function faqPageLd(faqs: Faq[]) {
  return {
    "@context": CONTEXT,
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
  };
}

/** The company, on the homepage: its profiles once given, a contact point only for a real phone number. */
export function organizationLd(site: SiteSettings) {
  const telephone = telHref(site.contacts?.phone)?.replace(/^tel:/, "");
  const email = mailHref(site.contacts?.email)?.replace(/^mailto:/, "");
  const sameAs = Object.values(site.social).filter((url): url is string => Boolean(url));
  return {
    "@context": CONTEXT,
    "@type": "Organization",
    name: BRAND,
    url: absoluteUrl("/"),
    description: site.tagline,
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(telephone ? { contactPoint: { "@type": "ContactPoint", telephone, ...(email ? { email } : {}), contactType: "customer support", areaServed: "IN" } } : {}),
  };
}

export function websiteLd() {
  return { "@context": CONTEXT, "@type": "WebSite", name: BRAND, url: absoluteUrl("/"), inLanguage: "en-IN" };
}

/** A VideoObject for each story with a YouTube video; stories still waiting for theirs claim nothing. */
export function videosLd(stories: Story[]) {
  return stories.flatMap((story) =>
    story.youtubeId
      ? [
          {
            "@context": CONTEXT,
            "@type": "VideoObject",
            name: story.title,
            description: story.quote,
            thumbnailUrl: youtubeThumb(story.youtubeId),
            uploadDate: story.uploadDate,
            duration: story.duration,
            embedUrl: `https://www.youtube-nocookie.com/embed/${story.youtubeId}`,
          },
        ]
      : [],
  );
}
