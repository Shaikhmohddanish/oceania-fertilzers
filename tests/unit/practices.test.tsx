// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Practices } from "@/components/home/Practices";
import { practices, practicesSection } from "@/content/home";

afterEach(cleanup);

const photo = { src: { src: "/fields.jpg", width: 1920, height: 1440, blurDataURL: "data:image/jpeg;base64,AAAA" }, alt: "Fields from above" };
const section = { ...practicesSection, image: photo };

describe("Practices", () => {
  it("sits under the skeleton's heading with its sentence", () => {
    render(<Practices section={section} items={practices} posts={[]} />);
    expect(screen.getByRole("region", { name: "Small changes. Big impact." })).toBeInTheDocument();
    expect(screen.getByText(practicesSection.lead)).toBeInTheDocument();
  });

  it("sends every practice to the blog until its guide is published", () => {
    render(<Practices section={section} items={practices} posts={[]} />);
    for (const practice of practices) expect(screen.getByRole("link", { name: practice.title })).toHaveAttribute("href", "/blog");
    expect(screen.getByRole("link", { name: practicesSection.action.label })).toHaveAttribute("href", "/blog");
  });

  it("links a practice to its guide once the guide is published", () => {
    render(<Practices section={section} items={practices} posts={[{ slug: "soil-health" }]} />);
    expect(screen.getByRole("link", { name: "Soil health" })).toHaveAttribute("href", "/blog/soil-health");
    expect(screen.getByRole("link", { name: "Crop rotation" })).toHaveAttribute("href", "/blog");
  });
});
