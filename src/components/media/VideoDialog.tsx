"use client";

import { Dialog } from "@/components/ui/Dialog";
import type { Story } from "@/content/types";
import { youtubeEmbed } from "@/lib/youtube";

/** The YouTube player, from youtube-nocookie.com, mounted only while the dialog is open. */
export function VideoDialog({ story, open, onClose }: { story: Story; open: boolean; onClose: () => void }) {
  if (!story.youtubeId) return null;
  return (
    <Dialog open={open} onClose={onClose} label={story.title} className="dialog--video">
      <div className="video-dialog__frame">
        <iframe
          src={youtubeEmbed(story.youtubeId)}
          title={story.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </Dialog>
  );
}
