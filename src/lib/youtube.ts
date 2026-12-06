const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtu.be",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
]);

/** The 11-character video id from a YouTube URL or a bare id; null for anything else. */
export function parseYouTubeId(input: string): string | null {
  const value = input.trim();
  if (VIDEO_ID.test(value)) return value;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (!YOUTUBE_HOSTS.has(url.hostname)) return null;

  let candidate: string | null;
  if (url.hostname === "youtu.be") candidate = url.pathname.split("/")[1] ?? null;
  else if (url.pathname === "/watch") candidate = url.searchParams.get("v");
  else candidate = url.pathname.match(/^\/(?:shorts|embed)\/([^/]+)/)?.[1] ?? null;

  return candidate && VIDEO_ID.test(candidate) ? candidate : null;
}

export function youtubeThumb(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

/** Privacy-enhanced embed that starts playing; only loaded after a visitor clicks. */
export function youtubeEmbed(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
}

/** An ISO 8601 duration ("PT1M5S") as a clock ("1:05"); empty for anything else. */
export function formatDuration(iso: string): string {
  const match = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso);
  if (!match || match.slice(1).every((part) => part === undefined)) return "";
  const [hours, minutes, seconds] = match.slice(1).map((part) => Number(part ?? 0));
  const ss = String(seconds).padStart(2, "0");
  return hours ? `${hours}:${String(minutes).padStart(2, "0")}:${ss}` : `${minutes}:${ss}`;
}
