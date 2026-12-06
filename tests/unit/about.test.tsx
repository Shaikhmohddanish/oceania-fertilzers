// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { TeamGrid } from "@/components/about/TeamGrid";
import { Timeline } from "@/components/about/Timeline";
import type { TeamMember } from "@/content/types";

afterEach(cleanup);

const member = (fields: Partial<TeamMember> & Pick<TeamMember, "id" | "name">): TeamMember => ({
  role: "Agronomist",
  bio: ["Works with farmers across Marathwada.", "Trained in soil science."],
  initials: "AP",
  ...fields,
});

describe("TeamGrid", () => {
  it("names each + button after the person it opens", () => {
    render(<TeamGrid members={[member({ id: "a", name: "Asha Patil" }), member({ id: "b", name: "Ravi More", initials: "RM" })]} />);
    expect(screen.getByRole("button", { name: "More about Asha Patil" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "More about Ravi More" })).toBeInTheDocument();
  });

  it("opens the person's bio in a dialog; Escape closes it and returns focus", async () => {
    const user = userEvent.setup();
    render(<TeamGrid members={[member({ id: "a", name: "Asha Patil" })]} />);
    const plus = screen.getByRole("button", { name: "More about Asha Patil" });
    await user.click(plus);
    const dialog = screen.getByRole("dialog", { name: "Asha Patil" });
    expect(within(dialog).getByText("Works with farmers across Marathwada.")).toBeInTheDocument();
    expect(within(dialog).getByText("Agronomist")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(plus).toHaveFocus();
  });

  it("renders nothing without team members", () => {
    const { container } = render(<TeamGrid members={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("Timeline", () => {
  it("runs from the earliest year to the latest", () => {
    render(
      <Timeline
        events={[
          { year: "2021", title: "Opened the Nanded depot" },
          { year: "2015", title: "Founded in Hingoli" },
          { year: "2019", title: "Launched Halad Special" },
        ]}
      />,
    );
    const years = within(screen.getByRole("list")).getAllByRole("listitem").map((item) => item.querySelector(".timeline__year")?.textContent);
    expect(years).toEqual(["2015", "2019", "2021"]);
  });

  it("renders nothing without events", () => {
    const { container } = render(<Timeline events={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
