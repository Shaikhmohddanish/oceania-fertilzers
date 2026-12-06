"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { useReducedMotion, useScripted } from "@/components/ui/hooks";
import type { Anatomy } from "@/content/types";
import { AnatomyInsight } from "./AnatomyInsight";
import { AnatomyPoint } from "./AnatomyPoint";

/** Delay between spots in the one wake-up pulse when the explorer first comes into view. */
const PULSE_STEP_MS = 110;
/** Where the labels stand beside the figure and the insight becomes a caption under it. */
const WIDE = "(min-width: 70rem)";

/**
 * Skeleton section 5, the site's signature: the Oceania farmer and his
 * fourteen points. Choosing a point lights it on the body, plays its icon's
 * small motion and shows its insight; choosing it again, or Escape, clears
 * it. Everything reads as a plain list before JavaScript runs.
 */
export function AnatomyExplorer({ anatomy }: { anatomy: Anatomy }) {
  const { title, intro, image, points } = anatomy;
  const [activeId, setActiveId] = useState<string | null>(null);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [pulsing, setPulsing] = useState(false);
  const scripted = useScripted();
  const reduce = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const active = points.find((point) => point.id === activeId) ?? null;

  useEffect(() => {
    const element = root.current;
    if (reduce || !element || typeof IntersectionObserver !== "function") return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setPulsing(true);
        timer = window.setTimeout(() => setPulsing(false), points.length * PULSE_STEP_MS + 900);
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [reduce, points.length]);

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && activeId) setActiveId(null);
  }

  function toggle(id: string) {
    const opening = activeId !== id;
    setActiveId(opening ? id : null);
    // On wide screens the insight is a caption under the figure: bring it into view if it is not.
    if (!opening || typeof window.matchMedia !== "function" || !window.matchMedia(WIDE).matches) return;
    window.requestAnimationFrame(() => caption.current?.scrollIntoView?.({ block: "nearest", behavior: reduce ? "auto" : "smooth" }));
  }

  const { width: W, height: H } = image.src;
  const stageStyle = { "--figure-ratio": `${W} / ${H}`, "--figure-wr": W / H } as CSSProperties;
  // The spotlight follows the chosen point.
  const figureStyle = (active ? { "--sx": `${active.anchor.x}%`, "--sy": `${active.anchor.y}%` } : undefined) as CSSProperties | undefined;

  return (
    <section
      id="anatomy"
      ref={root}
      className="section tone-paper-2 anatomy"
      aria-labelledby="anatomy-title"
      data-js={scripted ? "" : undefined}
      data-active={activeId ?? undefined}
      data-motion={reduce ? "reduce" : "full"}
      data-pulse={pulsing ? "" : undefined}
      onKeyDown={onKeyDown}
    >
      <div className="container">
        <div className="anatomy__head">
          <h2 id="anatomy-title" className="t-section">
            {title}
          </h2>
          <p className="lead">{intro}</p>
        </div>
        <div className="anatomy__stage" style={stageStyle}>
          <div className="anatomy__figure" style={figureStyle}>
            <Image className="anatomy__image" src={image.src} alt={image.alt} fill sizes="(min-width: 70rem) 300px, 30vw" />
            <span className="anatomy__veil" aria-hidden="true" />
            {/* Each label's leader line, from the figure's edge (where the label's rule ends) to its point,
                drawn in the image's own pixels so the box scales it evenly. */}
            <svg className="anatomy__lines" viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
              {points.map((point) => (
                <line
                  key={point.id}
                  x1={point.side === "left" ? 0 : W}
                  y1={(point.labelY / 100) * H}
                  x2={(point.anchor.x / 100) * W}
                  y2={(point.anchor.y / 100) * H}
                  pathLength={1}
                  data-active={point.id === activeId ? "" : undefined}
                />
              ))}
            </svg>
            {points.map((point, index) => (
              <span
                key={point.id}
                className="anatomy__spot"
                data-spot={point.id}
                data-active={point.id === activeId ? "" : undefined}
                data-preview={point.id === previewId && point.id !== activeId ? "" : undefined}
                style={{ "--x": `${point.anchor.x}%`, "--y": `${point.anchor.y}%`, "--i": index } as CSSProperties}
                aria-hidden="true"
              >
                {point.id === activeId && (
                  <>
                    <span className="anatomy__ripple" />
                    <span className="anatomy__ripple" />
                  </>
                )}
              </span>
            ))}
          </div>
          <ol className="anatomy__points">
            {points.map((point) => (
              <AnatomyPoint
                key={point.id}
                point={point}
                active={point.id === activeId}
                onToggle={() => toggle(point.id)}
                onPreview={setPreviewId}
              />
            ))}
          </ol>
        </div>
        {scripted && <AnatomyInsight ref={caption} point={active} />}
      </div>
    </section>
  );
}
