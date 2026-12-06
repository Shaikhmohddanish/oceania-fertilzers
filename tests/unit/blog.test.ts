import { afterEach, describe, expect, it, vi } from "vitest";
import { practices } from "@/content/home";
import { categoriesInUse, getPost, getPosts, parsePost, selectPosts } from "@/lib/blog";
import { getProduct } from "@/lib/content";

afterEach(() => {
  vi.unstubAllEnvs();
});

const post = (fields: Record<string, string> = {}, body = "## One\n\nA few words about soil.\n") => {
  const front = {
    title: "Soil health",
    description: "Why soil health decides your yield, and how to look after your soil season after season.",
    date: "2026-11-10",
    category: "practices",
    cover: "wheat-harvest",
    coverAlt: "A harvested wheat field",
    ...fields,
  };
  const lines = Object.entries(front).filter(([, value]) => value !== "").map(([key, value]) => `${key}: ${value}`);
  return `---\n${lines.join("\n")}\n---\n\n${body}`;
};

describe("parsePost", () => {
  it("throws an error naming the file when the frontmatter has no title", () => {
    expect(() => parsePost("no-title.mdx", post({ title: "" }))).toThrow(/no-title\.mdx/);
  });

  it("throws for an unknown category or cover, naming the file", () => {
    expect(() => parsePost("odd.mdx", post({ category: "recipes" }))).toThrow(/odd\.mdx/);
    expect(() => parsePost("odd.mdx", post({ cover: "no-such-photo" }))).toThrow(/odd\.mdx/);
  });

  it("takes the slug from the file name, defaults the author to the organisation and estimates reading time", () => {
    const { meta } = parsePost("soil-health.mdx", post({}, `## One\n\n${"word ".repeat(600)}\n`));
    expect(meta.slug).toBe("soil-health");
    expect(meta.author).toBe("Oceania Fertilizers");
    expect(meta.relatedProducts).toEqual([]);
    expect(meta.readingMinutes).toBe(3);
  });

  it("never reports less than a minute of reading", () => {
    expect(parsePost("short.mdx", post()).meta.readingMinutes).toBe(1);
  });
});

describe("selectPosts", () => {
  const posts = [
    parsePost("older.mdx", post({ title: "Older", date: "2026-10-01" })).meta,
    parsePost("unfinished.mdx", post({ title: "Unfinished", date: "2026-11-05", draft: "true" })).meta,
    parsePost("newer.mdx", post({ title: "Newer", date: "2026-11-01", category: "innovations" })).meta,
  ];

  it("lists posts newest first, drafts included before production", () => {
    expect(selectPosts(posts, { live: false }).map((p) => p.title)).toEqual(["Unfinished", "Newer", "Older"]);
  });

  it("leaves drafts out of the live build", () => {
    expect(selectPosts(posts, { live: true }).map((p) => p.title)).toEqual(["Newer", "Older"]);
  });

  it("keeps one category", () => {
    expect(selectPosts(posts, { category: "innovations", live: false }).map((p) => p.title)).toEqual(["Newer"]);
  });
});

describe("getPosts on the live build", () => {
  it("still lists the starter posts, which are not drafts", () => {
    vi.stubEnv("BUILD_SITE_ENV", "production");
    expect(getPosts()).toHaveLength(5);
  });
});

describe("the starter posts", () => {
  const posts = getPosts();

  it("are the five practice guides, newest first", () => {
    expect(posts).toHaveLength(5);
    const dates = posts.map((p) => p.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it("each run 600 to 900 words, with a description search engines show whole", () => {
    for (const p of posts) {
      expect(p.words, p.slug).toBeGreaterThanOrEqual(600);
      expect(p.words, p.slug).toBeLessThanOrEqual(900);
      expect(p.description.length, p.slug).toBeGreaterThanOrEqual(50);
      expect(p.description.length, p.slug).toBeLessThanOrEqual(160);
    }
  });

  it("relate only to products that exist", () => {
    for (const p of posts) for (const slug of p.relatedProducts) expect(getProduct(slug), `${p.slug} -> ${slug}`).toBeDefined();
  });

  it("include every guide a practice card links to", () => {
    const slugs = posts.map((p) => p.slug);
    for (const practice of practices) expect(slugs).toContain(practice.postSlug);
  });

  it("put only the categories with posts in use", () => {
    expect(categoriesInUse()).toEqual(["practices"]);
  });

  it("render with their headings listed for the table of contents", async () => {
    const soil = await getPost("soil-health");
    expect(soil).not.toBeNull();
    expect(soil!.headings.length).toBeGreaterThanOrEqual(3);
    expect(soil!.headings[0]).toEqual({ id: expect.stringMatching(/^[a-z0-9-]+$/), text: expect.any(String) });
  });

  it("return null for a post that does not exist", async () => {
    expect(await getPost("no-such-post")).toBeNull();
  });
});
