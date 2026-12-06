// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Toc } from "@/components/blog/Toc";
import { getPost } from "@/lib/blog";

afterEach(cleanup);

const headings = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `part-${i + 1}`, text: `Part ${i + 1}` }));

describe("Toc", () => {
  it("is left out for a post with fewer than three sections", () => {
    const { container } = render(<Toc headings={headings(2)} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("links each section from three up", () => {
    render(<Toc headings={headings(3)} />);
    const nav = screen.getByRole("navigation", { name: "On this page" });
    expect(within(nav).getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual(["#part-1", "#part-2", "#part-3"]);
  });
});

describe("a rendered post", () => {
  it("gives each section heading the id its table of contents links to", async () => {
    const post = await getPost("soil-health");
    render(<>{post!.content}</>);
    const ids = Array.from(document.querySelectorAll("h2")).map((h) => h.id);
    expect(ids).toEqual(post!.headings.map((h) => h.id));
  });
});
