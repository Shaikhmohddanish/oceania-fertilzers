// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import type { Slide } from "@/content/types";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const image = (name: string) => ({
  src: { src: `/${name}.jpg`, width: 1920, height: 1280, blurDataURL: "data:image/jpeg;base64,AAAA" },
  alt: `${name} photograph`,
});

const slides: Slide[] = [
  { id: "what", label: "What is Oceania", heading: "Let's understand the farming.", sentence: "Crop inputs and field know-how.", cta: { label: "About Oceania", href: "/about" }, image: image("wheat") },
  { id: "problem", label: "Biggest problem", heading: "Farming should not be guesswork.", sentence: "Guessing costs a season.", cta: { label: "Hear from farmers", href: "/testimonials" }, image: image("mist") },
  { id: "solution", label: "Solution", heading: "Better farming begins with understanding.", sentence: "Know your soil.", cta: { label: "Explore products", href: "/products" }, image: image("hills") },
];

const slide = (n: number) => screen.getByRole("group", { name: `${n} of 3` });
const isActive = (n: number) => slide(n).getAttribute("data-active") === "true" && !slide(n).hasAttribute("inert");
const chapter = (name: string) => screen.getByRole("button", { name });

describe("HeroCarousel", () => {
  it("sends only the first slide, without chapters, before JavaScript runs", () => {
    const html = renderToString(<HeroCarousel slides={slides} />);
    expect(html).toContain("understand the farming."); // the apostrophe is escaped in HTML
    expect(html).not.toContain("Farming should not be guesswork.");
    expect(html).not.toContain("<button");
    expect(html).not.toContain("data-js");
  });

  it("marks itself scripted once it runs in the browser", () => {
    render(<HeroCarousel slides={slides} />);
    expect(screen.getByRole("region", { name: "Oceania at a glance" })).toHaveAttribute("data-js");
  });

  it("has exactly one h1, the first slide's heading", () => {
    render(<HeroCarousel slides={slides} />);
    expect(screen.getAllByRole("heading", { level: 1, hidden: true })).toHaveLength(1);
    expect(within(slide(1)).getByRole("heading", { level: 1, hidden: true })).toHaveTextContent("Let's understand the farming.");
  });

  it("starts on the first slide with the others inert", () => {
    render(<HeroCarousel slides={slides} />);
    expect(isActive(1)).toBe(true);
    expect(slide(2)).toHaveAttribute("inert");
    expect(slide(3)).toHaveAttribute("inert");
  });

  it("names each chapter after the question its slide answers and marks the current one", () => {
    render(<HeroCarousel slides={slides} />);
    expect(chapter("What is Oceania")).toHaveAttribute("aria-current", "true");
    expect(chapter("Biggest problem")).not.toHaveAttribute("aria-current");
    expect(chapter("Solution")).not.toHaveAttribute("aria-current");
  });

  it("shows the slide a chapter points to", async () => {
    const user = userEvent.setup();
    render(<HeroCarousel slides={slides} />);
    await user.click(chapter("Biggest problem"));
    expect(isActive(2)).toBe(true);
    expect(slide(1)).toHaveAttribute("inert");
    expect(chapter("Biggest problem")).toHaveAttribute("aria-current", "true");
  });

  it("moves between chapters with the arrow keys, wrapping at the ends, focus following", async () => {
    const user = userEvent.setup();
    render(<HeroCarousel slides={slides} />);
    chapter("What is Oceania").focus();
    await user.keyboard("{ArrowLeft}");
    expect(isActive(3)).toBe(true);
    expect(chapter("Solution")).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(isActive(1)).toBe(true);
    await user.keyboard("{ArrowRight}");
    expect(isActive(2)).toBe(true);
    expect(chapter("Biggest problem")).toHaveFocus();
  });

  it("follows a horizontal swipe", () => {
    render(<HeroCarousel slides={slides} />);
    const region = screen.getByRole("region", { name: "Oceania at a glance" });
    fireEvent.pointerDown(region, { clientX: 300, clientY: 400, pointerType: "touch" });
    fireEvent.pointerUp(region, { clientX: 150, clientY: 410, pointerType: "touch" });
    expect(isActive(2)).toBe(true);
  });

  it("ignores a mostly vertical drag, which is the visitor scrolling", () => {
    render(<HeroCarousel slides={slides} />);
    const region = screen.getByRole("region", { name: "Oceania at a glance" });
    fireEvent.pointerDown(region, { clientX: 300, clientY: 600, pointerType: "touch" });
    fireEvent.pointerUp(region, { clientX: 220, clientY: 300, pointerType: "touch" });
    expect(isActive(1)).toBe(true);
  });

  it("never changes slide on its own", () => {
    vi.useFakeTimers();
    render(<HeroCarousel slides={slides} />);
    act(() => {
      vi.advanceTimersByTime(30_000);
    });
    expect(isActive(1)).toBe(true);
  });

  it("asks for the first slide's photograph first and the hidden ones at low priority", () => {
    render(<HeroCarousel slides={slides} />);
    const first = within(slide(1)).getByRole("img", { hidden: true });
    expect(first).toHaveAttribute("fetchpriority", "high");
    expect(first).toHaveAttribute("loading", "eager");
    const second = within(slide(2)).getByRole("img", { hidden: true });
    expect(second).toHaveAttribute("fetchpriority", "low");
    expect(second).toHaveAttribute("loading", "lazy");
  });
});
