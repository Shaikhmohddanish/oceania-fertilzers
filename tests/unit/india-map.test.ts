import { describe, expect, it } from "vitest";
import { project } from "@/components/contact/IndiaMap";
import { indiaOutline } from "@/content/geo/india-outline";

const inside = ({ x, y }: { x: number; y: number }) => x > 0 && x < indiaOutline.width && y > 0 && y < indiaOutline.height;

describe("project", () => {
  it("places Hingoli inside the outline's box", () => {
    expect(inside(project(19.72, 77.15))).toBe(true);
  });

  it("maps the box's corners to the map's corners", () => {
    const { bounds, width, height } = indiaOutline;
    const topLeft = project(bounds.maxLat, bounds.minLng);
    const bottomRight = project(bounds.minLat, bounds.maxLng);
    expect(topLeft.x).toBeCloseTo(0);
    expect(topLeft.y).toBeCloseTo(0);
    expect(bottomRight.x).toBeCloseTo(width, 0);
    expect(bottomRight.y).toBeCloseTo(height, 0);
  });

  it("keeps west to the left and north to the top", () => {
    const hingoli = project(19.72, 77.15);
    const ahmedabad = project(23.02, 72.57);
    expect(ahmedabad.x).toBeLessThan(hingoli.x);
    expect(ahmedabad.y).toBeLessThan(hingoli.y);
  });
});
