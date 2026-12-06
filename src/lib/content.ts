import { categories } from "@/content/categories";
import { crops } from "@/content/crops";
import { partners } from "@/content/partners";
import { products } from "@/content/products";
import { results } from "@/content/results";
import { site } from "@/content/site";
import { stories } from "@/content/stories";
import { team } from "@/content/team";
import { timeline } from "@/content/timeline";
import { filterResults, type ResultFilter } from "@/lib/filter-results";
import type { ApplicationMethod, Partner, Place, Product, Result, SiteSettings, Story, TeamMember, TimelineEvent } from "@/content/types";
import { samples } from "@/content-samples";
import { showSamples } from "@/lib/env";

export const APPLICATION_METHODS: ApplicationMethod[] = ["soil-application", "foliar", "fertigation", "seed-treatment"];

export const METHOD_LABELS: Record<ApplicationMethod, string> = {
  "soil-application": "Soil application",
  foliar: "Foliar",
  fertigation: "Fertigation",
  "seed-treatment": "Seed treatment",
};

export function isApplicationMethod(value: string): value is ApplicationMethod {
  return (APPLICATION_METHODS as string[]).includes(value);
}

/**
 * Skeleton samples stand in for a collection only where samples are visible
 * and only while the collection has no real items, so real content never
 * appears mixed with placeholders.
 */
export function mergeSamples<T>(real: T[], sampleItems: T[], show: boolean): T[] {
  return show && real.length === 0 ? sampleItems : real;
}

/** A category's accent key ("leaf"), for the coloured rule beside its name. */
export function categoryAccent(slug: string): string | undefined {
  return categories.find((category) => category.slug === slug)?.accent;
}

/** A category's display name ("Biostimulant"), or an empty string for an unknown slug. */
export function categoryName(slug: string): string {
  return categories.find((category) => category.slug === slug)?.name ?? "";
}

/** A crop's display name ("Soybean"), or an empty string for an unknown slug. */
export function cropName(slug: string): string {
  return crops.find((crop) => crop.slug === slug)?.name ?? "";
}

export function getProducts(): Product[] {
  return [...products].sort((a, b) => a.order - b.order);
}

/** Other products to explore from a product page: its own category first, then the rest in order. */
export function getMoreProducts(product: Product, limit = 4): Product[] {
  const others = getProducts().filter((other) => other.slug !== product.slug);
  const same = others.filter((other) => other.category === product.category);
  return [...same, ...others.filter((other) => other.category !== product.category)].slice(0, limit);
}

/** The digits of a real phone number; null for a missing or masked one ("+91 XXXXX XXXXX"). */
function realNumber(number: string | undefined): string | null {
  const digits = number?.replace(/[\s-]/g, "") ?? "";
  return /^\+?\d{10,15}$/.test(digits) ? digits : null;
}

/** A wa.me link for a real number; null for a missing or masked one. */
export function whatsappHref(number: string | undefined, text?: string): string | null {
  const digits = realNumber(number);
  if (!digits) return null;
  return `https://wa.me/${digits.replace(/^\+/, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

/** A tel: link for a real number; null for a missing or masked one. */
export function telHref(number: string | undefined): string | null {
  const digits = realNumber(number);
  return digits ? `tel:${digits}` : null;
}

/** A mailto: link for a real address; null for a placeholder ("Email to be confirmed"). */
export function mailHref(email: string | undefined): string | null {
  return email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? `mailto:${email}` : null;
}

/** "Village, District", or in full with the taluka; a name is never repeated. */
export function placeName(place: Place, detail: "short" | "full" = "short"): string {
  const parts = detail === "full" ? [place.village, place.taluka, place.district] : [place.village, place.district];
  return parts.filter((part, index) => part && parts.indexOf(part) === index).join(", ");
}

const LIST = new Intl.ListFormat("en-IN", { style: "long", type: "conjunction" });

/** Product names as a plain English list: "BINGOrhiza and Sanjivani N". */
export function productNames(slugs: string[]): string {
  return LIST.format(slugs.map((slug) => getProduct(slug)?.name ?? slug));
}

const DAY = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** An ISO date as "12 June 2024". */
export function formatDate(iso: string): string {
  return DAY.format(new Date(`${iso}T00:00:00Z`));
}

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getFeaturedProducts(limit = 4): Product[] {
  return getProducts()
    .filter((product) => product.featured)
    .slice(0, limit);
}

export function getProductsByMethod(method: ApplicationMethod): Product[] {
  return getProducts().filter((product) => product.methods.includes(method));
}

/** Methods at least one product uses; the rest get no landing page. */
export function getMethodsInUse(): ApplicationMethod[] {
  return APPLICATION_METHODS.filter((method) => getProductsByMethod(method).length > 0);
}

export function getResults(filter: ResultFilter = {}): Result[] {
  return filterResults(mergeSamples(results, samples.results, showSamples()), filter);
}

export type FilterOption = { value: string; label: string };

/** The gallery's filter choices: only the crops and products some result uses, by name, so no choice comes up empty. */
export function getGalleryFilters(): { crops: FilterOption[]; products: FilterOption[] } {
  const shown = getResults();
  const byLabel = (a: FilterOption, b: FilterOption) => a.label.localeCompare(b.label, "en");
  const crops = [...new Set(shown.map((result) => result.crop))].map((slug) => ({ value: slug, label: cropName(slug) }));
  const used = [...new Set(shown.flatMap((result) => result.products))];
  return {
    crops: crops.sort(byLabel),
    products: used.map((slug) => ({ value: slug, label: getProduct(slug)?.name ?? slug })).sort(byLabel),
  };
}

export function getResultsForProduct(slug: string): Result[] {
  return getResults({ product: slug });
}

export function getStories(options: { home?: boolean; product?: string } = {}): Story[] {
  return mergeSamples(stories, samples.stories, showSamples()).filter(
    (story) => (!options.home || story.onHome) && (!options.product || story.products.includes(options.product)),
  );
}

export function getTeam(): TeamMember[] {
  return mergeSamples(team, samples.team, showSamples());
}

export function getTimeline(): TimelineEvent[] {
  return mergeSamples(timeline, samples.timeline, showSamples());
}

export function getPartners(): Partner[] {
  return mergeSamples(partners, samples.partners, showSamples());
}

/** Site settings; unverified contacts are hidden, or masked on review builds. */
export function getSite(): SiteSettings {
  return { ...site, contacts: site.contacts ?? (showSamples() ? samples.contacts : null) };
}
