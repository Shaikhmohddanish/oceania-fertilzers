"use client";

import { useEffect, useRef, useState } from "react";
import { YouTubeFacade } from "@/components/media/YouTubeFacade";
import { Icon } from "@/components/ui/Icon";
import { useReducedMotion, useScripted } from "@/components/ui/hooks";
import type { Story } from "@/content/types";
import { cropName } from "@/lib/content";

/**
 * Skeleton sections 6 and 7: the farmers' videos in a row that scrolls on
 * its own (touch, trackpad, keyboard), with next and previous buttons only
 * when the row is wider than the screen. Place and crop sit on their own lines.
 */
export function VideoSlider({ title, stories }: { title: string; stories: Story[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });
  const scripted = useScripted();
  const reduce = useReducedMotion();

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const update = () =>
      setEdges({
        start: element.scrollLeft <= 4,
        end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 4,
      });
    const frame = window.requestAnimationFrame(update);
    element.addEventListener("scroll", update, { passive: true });
    const resize = typeof ResizeObserver === "function" ? new ResizeObserver(update) : null;
    resize?.observe(element);
    return () => {
      window.cancelAnimationFrame(frame);
      element.removeEventListener("scroll", update);
      resize?.disconnect();
    };
  }, []);

  function step(direction: 1 | -1) {
    const element = track.current;
    const card = element?.querySelector("li");
    if (!element || !card) return;
    const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
    element.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: reduce ? "auto" : "smooth" });
  }

  const overflowing = !(edges.start && edges.end);

  return (
    <section className="section tone-ink videos" aria-labelledby="videos-title">
      <div className="container">
        <div className="videos__head">
          <h2 id="videos-title" className="t-section">
            {title}
          </h2>
          {scripted && overflowing && (
            <div className="videos__controls">
              <button type="button" className="icon-button" aria-label="Previous videos" disabled={edges.start} onClick={() => step(-1)}>
                <Icon name="chevron-left" size={20} />
              </button>
              <button type="button" className="icon-button" aria-label="Next videos" disabled={edges.end} onClick={() => step(1)}>
                <Icon name="chevron-right" size={20} />
              </button>
            </div>
          )}
        </div>
        <ul
          ref={track}
          className={stories.length === 1 ? "videos__track videos__track--single" : stories.length === 2 ? "videos__track videos__track--pair" : "videos__track"}
        >
          {stories.map((story) => (
            <li key={story.id} className="videos__card">
              <YouTubeFacade story={story} />
              <blockquote className="videos__quote">
                <p>&ldquo;{story.quote}&rdquo;</p>
              </blockquote>
              <p className="videos__name">{story.farmerName}</p>
              <p className="videos__meta">{story.place}</p>
              <p className="videos__meta">{cropName(story.crop)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
