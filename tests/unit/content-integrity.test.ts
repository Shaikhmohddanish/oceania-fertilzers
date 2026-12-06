import { describe, expect, it } from "vitest";
import { anatomy } from "@/content/anatomy";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { categories } from "@/content/categories";
import { photoCredits } from "@/content/credits";
import { crops } from "@/content/crops";
import { offers, practices, slides } from "@/content/home";
import { products } from "@/content/products";
import { results } from "@/content/results";
import { stories } from "@/content/stories";
import { team } from "@/content/team";
import { campaign } from "@/content/testimonials";
import type { Story } from "@/content/types";
import { samples } from "@/content-samples";
import { ICON_NAMES } from "@/components/ui/Icon";
import { parseYouTubeId } from "@/lib/youtube";

const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
const productSlugs = new Set(products.map((p) => p.slug));
const cropSlugs = new Set(crops.map((c) => c.slug));
const allResults = [...results, ...samples.results];
const allStories = [...stories, ...samples.stories];

/** Why a real (non-sample) story could not be published, if anything. */
function storyProblems(story: Story): string[] {
  const problems: string[] = [];
  // The bare 11-character ID: a pasted link would break the still and the player.
  if (!story.youtubeId || parseYouTubeId(story.youtubeId) !== story.youtubeId) problems.push("youtubeId");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(story.uploadDate)) problems.push("uploadDate");
  if (!/^PT(\d+H)?(\d+M)?(\d+S)?$/.test(story.duration) || story.duration === "PT") problems.push("duration");
  return problems;
}

describe("products", () => {
  it("have unique slugs", () => {
    expect(productSlugs.size).toBe(products.length);
  });

  it.each(products.map((p) => [p.slug, p] as const))("%s has copy, a known category and an image", (_slug, p) => {
    expect(p.name.trim()).not.toBe("");
    expect(p.summary.trim()).not.toBe("");
    expect(p.description.length).toBeGreaterThan(0);
    for (const paragraph of p.description) expect(paragraph.trim()).not.toBe("");
    expect(categories.map((c) => c.slug)).toContain(p.category);
    expect(p.images.length).toBeGreaterThan(0);
    for (const image of p.images) expect(image.alt.trim()).not.toBe("");
  });

  it("feature between one and four products", () => {
    const featured = products.filter((p) => p.featured).length;
    expect(featured).toBeGreaterThanOrEqual(1);
    expect(featured).toBeLessThanOrEqual(4);
  });
});

describe("results and stories", () => {
  it.each(allResults.map((r) => [r.id, r] as const))("result %s names known products and a known crop", (_id, r) => {
    expect(r.products.length).toBeGreaterThan(0);
    for (const slug of r.products) expect(productSlugs).toContain(slug);
    expect(cropSlugs).toContain(r.crop);
  });

  it.each(allStories.map((s) => [s.id, s] as const))("story %s names known products and a known crop", (_id, s) => {
    for (const slug of s.products) expect(productSlugs).toContain(slug);
    expect(cropSlugs).toContain(s.crop);
  });

  it("want the bare video ID, because the still and the player are built from it", () => {
    const linked = { ...samples.stories[0], sample: undefined, youtubeId: "https://youtu.be/dQw4w9WgXcQ", uploadDate: "2026-11-02", duration: "PT0M38S" } as Story;
    expect(storyProblems(linked)).toEqual(["youtubeId"]);
    expect(storyProblems({ ...linked, youtubeId: "dQw4w9WgXcQ" })).toEqual([]);
  });

  it("flag an unpublishable real story", () => {
    const broken = { ...samples.stories[0], sample: undefined, youtubeId: null, uploadDate: "soon", duration: "38s" } as Story;
    expect(storyProblems(broken)).toEqual(["youtubeId", "uploadDate", "duration"]);
  });

  it("only publish real stories with a YouTube video, an upload date and an ISO duration", () => {
    for (const story of stories.filter((s) => !s.sample)) expect(storyProblems(story)).toEqual([]);
  });
});

describe("personal data", () => {
  function phoneKeys(value: unknown, path = ""): string[] {
    if (Array.isArray(value)) return value.flatMap((item, i) => phoneKeys(item, `${path}[${i}]`));
    if (value && typeof value === "object") {
      return Object.entries(value).flatMap(([key, child]) => [
        ...(/phone|mobile/i.test(key) ? [`${path}.${key}`] : []),
        ...phoneKeys(child, `${path}.${key}`),
      ]);
    }
    return [];
  }

  it("stores no phone numbers for farmers, story subjects or team members", () => {
    expect(phoneKeys({ results, stories, team, samples: { results: samples.results, stories: samples.stories, team: samples.team } })).toEqual([]);
  });
});

describe("anatomy of an Oceania farmer", () => {
  it("has exactly fourteen points with unique ids", () => {
    expect(anatomy.points).toHaveLength(14);
    expect(new Set(anatomy.points.map((p) => p.id)).size).toBe(14);
  });

  it.each(anatomy.points.map((p) => [p.id, p] as const))("%s has a label, a short insight and an anchor on the figure", (_id, p) => {
    expect(p.label.trim()).not.toBe("");
    expect(words(p.insight)).toBeGreaterThan(0);
    expect(words(p.insight)).toBeLessThanOrEqual(14);
    expect(p.anchor.x).toBeGreaterThanOrEqual(0);
    expect(p.anchor.x).toBeLessThanOrEqual(100);
    expect(p.anchor.y).toBeGreaterThanOrEqual(0);
    expect(p.anchor.y).toBeLessThanOrEqual(100);
    expect(["left", "right"]).toContain(p.side);
    expect(p.labelY).toBeGreaterThanOrEqual(0);
    expect(p.labelY).toBeLessThanOrEqual(100);
  });

  it.each(anatomy.points.filter((p) => p.href).map((p) => [p.id, p] as const))("%s names where its link goes", (_id, p) => {
    expect(p.linkLabel?.trim()).toBeTruthy();
    expect(p.linkLabel).not.toMatch(/^(learn|read) more$/i);
  });

  it.each(["left", "right"] as const)("keeps the %s labels far enough apart to stand side by side", (side) => {
    const ys = anatomy.points.filter((p) => p.side === side).map((p) => p.labelY).sort((a, b) => a - b);
    for (let i = 1; i < ys.length; i++) expect(ys[i] - ys[i - 1]).toBeGreaterThanOrEqual(7);
  });

  it("writes its intro without an em dash", () => {
    expect(anatomy.intro).not.toContain("\u2014");
  });
});

describe("icons", () => {
  it("every icon the content names exists in the icon set", () => {
    const used = [...anatomy.points.map((p) => p.icon), ...practices.map((p) => p.icon), ...campaign.benefits.map((b) => b.icon)];
    expect(used.filter((name) => !(ICON_NAMES as string[]).includes(name))).toEqual([]);
  });
});

describe("hero slides", () => {
  it("number between one and three", () => {
    expect(slides.length).toBeGreaterThanOrEqual(1);
    expect(slides.length).toBeLessThanOrEqual(3);
  });

  it.each(slides.map((s) => [s.id, s] as const))("%s keeps to Hallmark's hero limits", (_id, s) => {
    expect(words(s.heading)).toBeLessThanOrEqual(7);
    expect(words(s.sentence)).toBeLessThanOrEqual(12);
    expect(s.cta.href.startsWith("/")).toBe(true);
    expect(s.image.alt.trim()).not.toBe("");
  });

  // The client's handwritten note on the brand proposal (27 Oct 2026).
  it("open with the client's brand line", () => {
    expect(slides[0].heading).toBe("Let's understand farming together.");
  });

  // The proposal: a national brand; Maharashtra is the operating context, not the headline.
  it("keep Maharashtra out of the headlines", () => {
    for (const s of slides) expect(`${s.heading} ${s.sentence}`).not.toMatch(/Maharashtra/);
  });
});

// The client's confirmed offers from the brand proposal, with the farmer videos they added by hand.
describe("home offers", () => {
  it("are the four the client confirmed", () => {
    expect(offers.map((offer) => offer.id)).toEqual(["order", "advice", "visit", "videos"]);
  });

  it.each(offers.map((o) => [o.id, o] as const))("%s keeps its line short", (_id, offer) => {
    expect(words(offer.text)).toBeLessThanOrEqual(12);
    expect(ICON_NAMES).toContain(offer.icon);
  });
});

describe("library photographs", () => {
  const files = readdirSync(join(process.cwd(), "src/content/images/library"));

  it("exist", () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(files)("%s is credited to its author, licence and source page", (file) => {
    const credit = photoCredits.find((c) => c.file === file);
    expect(credit, `add ${file} to src/content/credits.ts`).toBeDefined();
    expect(credit!.author.trim()).not.toBe("");
    expect(credit!.license.trim()).not.toBe("");
    expect(credit!.href).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
  });
});

describe("testimonials campaign", () => {
  const words = (text: string) => text.trim().split(/\s+/).length;

  it("keeps the hero to a short headline and one sentence", () => {
    expect(words(campaign.headline)).toBeLessThanOrEqual(7);
    expect(words(campaign.sentence)).toBeLessThanOrEqual(12);
  });

  it("promotes a product that exists", () => {
    expect(products.map((p) => p.slug)).toContain(campaign.product);
  });
});
