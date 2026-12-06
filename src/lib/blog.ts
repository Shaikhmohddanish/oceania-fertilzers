import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import type { ReactNode } from "react";
import { z } from "zod";
import { mdxComponents, slugify } from "@/components/blog/MdxComponents";
import { covers, type CoverName } from "@/content/blog-covers";
import { siteEnv } from "@/lib/env";

// Posts live as Markdown (MDX) files in web/content/blog, one per post; the
// file name is the address. Every path below is written out from
// process.cwd() so the build traces only that folder into the server output.

export const CATEGORIES = {
  articles: "Articles",
  practices: "Practices",
  innovations: "Innovations",
  "crop-guides": "Crop guides",
} as const;
export type Category = keyof typeof CATEGORIES;

const WORDS_PER_MINUTE = 200;
const ORGANISATION = "Oceania Fertilizers";

// YAML reads an unquoted 2026-11-10 as a date; keep it as the ISO day.
const isoDay = z.preprocess((value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value), z.iso.date());

const Frontmatter = z.object({
  title: z.string().trim().min(1, "a title is required"),
  description: z.string().trim().min(1, "a description is required"),
  date: isoDay,
  updated: isoDay.optional(),
  category: z.enum(Object.keys(CATEGORIES) as [Category, ...Category[]]),
  cover: z.enum(Object.keys(covers) as [CoverName, ...CoverName[]]),
  coverAlt: z.string().trim().min(1, "the cover needs alt text"),
  author: z.string().trim().min(1).default(ORGANISATION),
  relatedProducts: z.array(z.string()).default([]),
  draft: z.boolean().optional(),
});

export type PostMeta = z.infer<typeof Frontmatter> & { slug: string; words: number; readingMinutes: number };
export type Heading = { id: string; text: string };

const countWords = (text: string) =>
  text
    .replace(/[#*_>`]/g, " ")
    .split(/\s+/)
    .filter((word) => /[A-Za-z0-9]/.test(word)).length;

/** Reads one post. A missing or wrong field throws an error that names the file, so a bad post fails the build. */
export function parsePost(file: string, source: string): { meta: PostMeta; body: string } {
  const { data, content } = matter(source);
  const parsed = Frontmatter.safeParse(data);
  if (!parsed.success) {
    const problems = parsed.error.issues.map((issue) => `${issue.path.join(".") || "frontmatter"}: ${issue.message}`).join("; ");
    throw new Error(`${file}: ${problems}`);
  }
  const words = countWords(content);
  return {
    meta: { ...parsed.data, slug: path.basename(file, ".mdx"), words, readingMinutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)) },
    body: content,
  };
}

/** Posts newest first, one category or all; drafts are left out of the live build. */
export function selectPosts(posts: PostMeta[], { category, live }: { category?: Category; live: boolean }): PostMeta[] {
  return posts
    .filter((meta) => !(live && meta.draft) && (!category || meta.category === category))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

/** Published posts, newest first; drafts show everywhere except the live build. */
export function getPosts({ category }: { category?: Category } = {}): PostMeta[] {
  const posts = readdirSync(path.join(process.cwd(), "content", "blog"))
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => parsePost(file, readFileSync(path.join(process.cwd(), "content", "blog", file), "utf8")).meta);
  return selectPosts(posts, { category, live: siteEnv() === "production" });
}

/** Categories that have at least one post; only these get a page. */
export function categoriesInUse(): Category[] {
  const used = new Set(getPosts().map((post) => post.category));
  return (Object.keys(CATEGORIES) as Category[]).filter((category) => used.has(category));
}

export function isCategory(value: string): value is Category {
  return Object.hasOwn(CATEGORIES, value);
}

/** One post, rendered, with its section headings for the table of contents; null when there is no such post. */
export async function getPost(slug: string): Promise<{ meta: PostMeta; content: ReactNode; headings: Heading[] } | null> {
  const meta = getPosts().find((post) => post.slug === slug);
  if (!meta) return null;
  const { body } = parsePost(`${slug}.mdx`, readFileSync(path.join(process.cwd(), "content", "blog", `${slug}.mdx`), "utf8"));
  const { content } = await compileMDX({ source: body, components: mdxComponents });
  const headings = [...body.matchAll(/^## (.+)$/gm)].map((match) => {
    const text = match[1].replace(/[*_`]/g, "").trim();
    return { id: slugify(text), text };
  });
  return { meta, content, headings };
}
