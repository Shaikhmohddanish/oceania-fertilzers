// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import { BeforeAfter } from "@/components/media/BeforeAfter";

afterEach(cleanup);

const photo = (name: string, label: string) => ({
  src: { src: `/${name}.webp`, width: 142, height: 106, blurDataURL: "data:image/webp;base64,AAAA" },
  alt: `${name} plot`,
  label,
});
const before = photo("before", "Before");
const after = photo("after", "After");

/** The comparison's frame, laid out 200px wide at the left edge (jsdom has no layout). */
function framed(slider: HTMLElement): HTMLElement {
  const frame = slider.closest<HTMLElement>(".compare")!;
  frame.getBoundingClientRect = () => ({ left: 0, top: 0, width: 200, height: 150, right: 200, bottom: 150, x: 0, y: 0, toJSON: () => ({}) });
  return frame;
}

describe("BeforeAfter", () => {
  it("is a slider that starts halfway", () => {
    render(<BeforeAfter before={before} after={after} />);
    expect(screen.getByRole("slider", { name: "Before and after" })).toHaveAttribute("aria-valuenow", "50");
  });

  it("moves five at a time with the arrow keys and to the ends with Home and End", async () => {
    const user = userEvent.setup();
    render(<BeforeAfter before={before} after={after} />);
    const slider = screen.getByRole("slider", { name: "Before and after" });
    slider.focus();
    await user.keyboard("{ArrowRight}");
    expect(slider).toHaveAttribute("aria-valuenow", "55");
    await user.keyboard("{ArrowLeft}{ArrowLeft}");
    expect(slider).toHaveAttribute("aria-valuenow", "45");
    await user.keyboard("{Home}");
    expect(slider).toHaveAttribute("aria-valuenow", "0");
    await user.keyboard("{End}");
    expect(slider).toHaveAttribute("aria-valuenow", "100");
  });

  // The Compare style: a mouse needs no press, the line simply follows it.
  it("follows a mouse across the photo without a press, and returns to halfway when it leaves", () => {
    render(<BeforeAfter before={before} after={after} />);
    const slider = screen.getByRole("slider", { name: "Before and after" });
    const frame = framed(slider);
    fireEvent.pointerMove(frame, { clientX: 150, pointerType: "mouse" });
    expect(slider).toHaveAttribute("aria-valuenow", "75");
    fireEvent.pointerMove(frame, { clientX: 20, pointerType: "mouse" });
    expect(slider).toHaveAttribute("aria-valuenow", "10");
    fireEvent.pointerLeave(frame, { pointerType: "mouse" });
    expect(slider).toHaveAttribute("aria-valuenow", "50");
  });

  it("moves only under a pressed finger, so a scrolling thumb does not drag it", () => {
    render(<BeforeAfter before={before} after={after} />);
    const slider = screen.getByRole("slider", { name: "Before and after" });
    const frame = framed(slider);
    fireEvent.pointerMove(frame, { clientX: 150, pointerType: "touch" });
    expect(slider).toHaveAttribute("aria-valuenow", "50");
    fireEvent.pointerDown(frame, { clientX: 50, pointerType: "touch", pointerId: 1 });
    expect(slider).toHaveAttribute("aria-valuenow", "25");
    fireEvent.pointerMove(frame, { clientX: 100, pointerType: "touch", pointerId: 1 });
    expect(slider).toHaveAttribute("aria-valuenow", "50");
    fireEvent.pointerUp(frame, { pointerType: "touch", pointerId: 1 });
    fireEvent.pointerMove(frame, { clientX: 180, pointerType: "touch" });
    expect(slider).toHaveAttribute("aria-valuenow", "50");
  });

  it("shows both photographs side by side, labelled, before JavaScript runs", () => {
    const html = renderToString(<BeforeAfter before={before} after={after} />);
    expect(html).toContain("before plot");
    expect(html).toContain("after plot");
    expect(html).toContain(">Before<");
    expect(html).toContain(">After<");
    expect(html).not.toContain('role="slider"');
  });
});
