import { describe, expect, it } from "vitest";
import { formatDuration, parseYouTubeId, youtubeEmbed, youtubeThumb } from "@/lib/youtube";

describe("parseYouTubeId", () => {
  it.each([
    ["https://www.youtube.com/watch?v=dQw4w9WgXcQ", "dQw4w9WgXcQ"],
    ["https://youtube.com/watch?feature=share&v=dQw4w9WgXcQ&t=30", "dQw4w9WgXcQ"],
    ["https://m.youtube.com/watch?v=dQw4w9WgXcQ", "dQw4w9WgXcQ"],
    ["https://youtu.be/dQw4w9WgXcQ?si=abc123", "dQw4w9WgXcQ"],
    ["https://www.youtube.com/shorts/dQw4w9WgXcQ", "dQw4w9WgXcQ"],
    ["https://www.youtube.com/embed/dQw4w9WgXcQ", "dQw4w9WgXcQ"],
    ["https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ", "dQw4w9WgXcQ"],
    ["dQw4w9WgXcQ", "dQw4w9WgXcQ"],
    ["  dQw4w9WgXcQ  ", "dQw4w9WgXcQ"],
  ])("parses %s", (input, id) => {
    expect(parseYouTubeId(input)).toBe(id);
  });

  it.each([
    "",
    "hello",
    "dQw4w9WgXc!",
    "https://vimeo.com/123456789",
    "https://www.youtube.com/watch?v=tooshort",
    "https://example.com/watch?v=dQw4w9WgXcQ",
    "https://youtu.be.evil.com/dQw4w9WgXcQ",
  ])("rejects %j", (input) => {
    expect(parseYouTubeId(input)).toBeNull();
  });
});

describe("YouTube URLs", () => {
  it("builds a privacy-enhanced embed URL that starts playing", () => {
    const url = new URL(youtubeEmbed("dQw4w9WgXcQ"));
    expect(url.origin + url.pathname).toBe("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ");
    expect(url.searchParams.get("autoplay")).toBe("1");
  });

  it("builds the high-quality thumbnail URL", () => {
    expect(youtubeThumb("dQw4w9WgXcQ")).toBe("https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg");
  });
});

describe("formatDuration", () => {
  it.each([
    ["PT0M38S", "0:38"],
    ["PT38S", "0:38"],
    ["PT1M5S", "1:05"],
    ["PT12M0S", "12:00"],
    ["PT1H2M3S", "1:02:03"],
  ])("reads %s as %s", (iso, clock) => {
    expect(formatDuration(iso)).toBe(clock);
  });

  it("returns an empty string for anything that is not an ISO duration", () => {
    expect(formatDuration("38 seconds")).toBe("");
  });
});
