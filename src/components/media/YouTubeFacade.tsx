"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { Story } from "@/content/types";
import { formatDuration, youtubeThumb } from "@/lib/youtube";
import { VideoDialog } from "./VideoDialog";
import { focusOpener } from "@/components/ui/Dialog";

const SIZES = "(min-width: 60rem) 25vw, 80vw";

/**
 * A video's still with a play button. The player loads only after a click,
 * in a dialog; the still comes through our own image optimiser, so the
 * browser contacts YouTube for nothing until then.
 */
export function YouTubeFacade({ story }: { story: Story }) {
  const [playing, setPlaying] = useState(false);
  const duration = formatDuration(story.duration);

  if (!story.youtubeId) {
    return (
      <div className="video">
        {story.thumbnail && <Image className="video__still" src={story.thumbnail.src} alt={story.thumbnail.alt} fill sizes={SIZES} placeholder="blur" />}
        <p className="video__badge video__badge--pending">Coming soon</p>
      </div>
    );
  }

  return (
    <>
      <button type="button" className="video" aria-label={`Play ${story.title}${duration ? `, ${duration}` : ""}`} onClick={(event) => {
          focusOpener(event);
          setPlaying(true);
        }}
      >
        <Image className="video__still" src={story.thumbnail?.src ?? youtubeThumb(story.youtubeId)} alt="" fill sizes={SIZES} />
        <span className="video__play">
          <Icon name="play" size={24} />
        </span>
        {duration && <span className="video__badge video__badge--duration">{duration}</span>}
      </button>
      <VideoDialog story={story} open={playing} onClose={() => setPlaying(false)} />
    </>
  );
}
