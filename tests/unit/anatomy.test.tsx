// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AnatomyExplorer } from "@/components/home/anatomy/AnatomyExplorer";
import { anatomy as content } from "@/content/anatomy";

// The real labels and insights, with a stand-in for the image: under Vitest a
// static import is a bare URL, not Next's image object.
const anatomy = {
  ...content,
  image: { src: { src: "/farmer.webp", width: 166, height: 580, blurDataURL: "data:image/webp;base64,AAAA" }, alt: content.image.alt },
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const EYES = "Eyes for what's happening in the field";
const point = (id: string) => anatomy.points.find((p) => p.id === id)!;
const explorer = () => screen.getByRole("region", { name: anatomy.title });
const html = (text: string) => text.replace(/&/g, "&amp;").replace(/'/g, "&#x27;");

describe("AnatomyExplorer", () => {
  it("offers one button per point, named by its label", () => {
    render(<AnatomyExplorer anatomy={anatomy} />);
    expect(within(explorer()).getAllByRole("button")).toHaveLength(14);
    for (const p of anatomy.points) expect(screen.getByRole("button", { name: p.label })).toBeInTheDocument();
  });

  it("makes a chosen point the only pressed one and says its insight", async () => {
    const user = userEvent.setup();
    render(<AnatomyExplorer anatomy={anatomy} />);
    await user.click(screen.getByRole("button", { name: EYES }));
    const pressed = screen.getAllByRole("button", { pressed: true });
    expect(pressed).toHaveLength(1);
    expect(pressed[0]).toHaveAccessibleName(EYES);
    expect(screen.getByRole("status")).toHaveTextContent(point("eyes").insight);
    expect(explorer()).toHaveAttribute("data-active", "eyes");
  });

  it("lights the chosen point's spot on the figure", async () => {
    const user = userEvent.setup();
    render(<AnatomyExplorer anatomy={anatomy} />);
    await user.click(screen.getByRole("button", { name: EYES }));
    expect(explorer().querySelector('[data-spot="eyes"]')).toHaveAttribute("data-active");
    expect(explorer().querySelectorAll("[data-spot][data-active]")).toHaveLength(1);
  });

  it("clears on a second click", async () => {
    const user = userEvent.setup();
    render(<AnatomyExplorer anatomy={anatomy} />);
    const eyes = screen.getByRole("button", { name: EYES });
    await user.click(eyes);
    await user.click(eyes);
    expect(screen.queryAllByRole("button", { pressed: true })).toHaveLength(0);
    expect(explorer()).not.toHaveAttribute("data-active");
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("clears on Escape", async () => {
    const user = userEvent.setup();
    render(<AnatomyExplorer anatomy={anatomy} />);
    await user.click(screen.getByRole("button", { name: EYES }));
    await user.keyboard("{Escape}");
    expect(screen.queryAllByRole("button", { pressed: true })).toHaveLength(0);
  });

  it("links an insight onward when its point has somewhere to go", async () => {
    const user = userEvent.setup();
    render(<AnatomyExplorer anatomy={anatomy} />);
    await user.click(screen.getByRole("button", { name: "Feet on the ground" }));
    const feet = point("feet");
    expect(within(screen.getByRole("status")).getByRole("link", { name: feet.linkLabel })).toHaveAttribute("href", feet.href);
  });

  it("marks reduced motion when the visitor asks for it", () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("reduce"),
      media: query,
      onchange: null,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
      dispatchEvent: () => false,
    }));
    render(<AnatomyExplorer anatomy={anatomy} />);
    expect(explorer()).toHaveAttribute("data-motion", "reduce");
  });

  it("sends every label and insight before JavaScript runs, with no hidden state", () => {
    const page = renderToString(<AnatomyExplorer anatomy={anatomy} />);
    for (const p of anatomy.points) {
      expect(page).toContain(html(p.label));
      expect(page).toContain(html(p.insight));
    }
    expect(page).not.toContain("data-js");
    expect(page).not.toContain('role="status"');
  });
});
