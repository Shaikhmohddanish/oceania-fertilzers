// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { YouTubeFacade } from "@/components/media/YouTubeFacade";
import type { Story } from "@/content/types";
import { youtubeEmbed } from "@/lib/youtube";

afterEach(cleanup);

const story = (fields: Partial<Story> = {}): Story => ({
  id: "santosh",
  youtubeId: "dQw4w9WgXcQ",
  thumbnail: { src: { src: "/santosh.webp", width: 295, height: 166, blurDataURL: "data:image/webp;base64,AAAA" }, alt: "Santosh Patil in his soybean field" },
  title: "Santosh Patil on his soybean crop",
  quote: "After using the program, I saw stronger roots.",
  farmerName: "Santosh Patil",
  place: "Hingoli",
  crop: "soybean",
  products: [],
  duration: "PT0M38S",
  uploadDate: "2024-10-01",
  onHome: true,
  ...fields,
});

const PLAY = "Play Santosh Patil on his soybean crop, 0:38";

describe("YouTubeFacade", () => {
  it("loads nothing from YouTube until it is played", () => {
    render(<YouTubeFacade story={story()} />);
    expect(document.querySelector("iframe")).toBeNull();
    expect(screen.getByRole("button", { name: PLAY })).toBeInTheDocument();
  });

  it("plays the video in a dialog once clicked", async () => {
    const user = userEvent.setup();
    render(<YouTubeFacade story={story()} />);
    await user.click(screen.getByRole("button", { name: PLAY }));
    expect(screen.getByRole("dialog", { name: "Santosh Patil on his soybean crop" })).toBeInTheDocument();
    expect(document.querySelector("iframe")).toHaveAttribute("src", youtubeEmbed("dQw4w9WgXcQ"));
  });

  it("removes the player and returns focus when the dialog closes", async () => {
    const user = userEvent.setup();
    render(<YouTubeFacade story={story()} />);
    const play = screen.getByRole("button", { name: PLAY });
    await user.click(play);
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(document.querySelector("iframe")).toBeNull();
    expect(play).toHaveFocus();
  });

  it("says the video is still to come when a story has no link yet", () => {
    render(<YouTubeFacade story={story({ youtubeId: null })} />);
    expect(screen.getByText("Coming soon")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByRole("img", { name: "Santosh Patil in his soybean field" })).toBeInTheDocument();
  });
});
