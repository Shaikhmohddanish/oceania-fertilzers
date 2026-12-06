"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Button } from "@/components/ui/Button";
import { useScripted } from "@/components/ui/hooks";
import type { Slide } from "@/content/types";

/** Horizontal travel, in pixels, that counts as a swipe. */
const SWIPE_MIN = 48;

/**
 * The skeleton's three banners as one crossfading hero. It never moves on its
 * own (Hallmark craft §4): the visitor picks a chapter, uses the arrow keys on
 * the chapters, or swipes. The server sends only the first slide; the others
 * and the chapters arrive once JavaScript runs, so without it the first slide
 * stands alone and nothing competes with its photograph while the page loads.
 */
export function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [current, setCurrent] = useState(0);
  const scripted = useScripted();
  const chapters = useRef<(HTMLButtonElement | null)[]>([]);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const shown = scripted ? slides : slides.slice(0, 1);
  const count = slides.length;
  const wrap = (index: number) => (index + count) % count;

  function onChapterKey(event: KeyboardEvent<HTMLButtonElement>) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (step === 0) return;
    event.preventDefault();
    const next = wrap(current + step);
    setCurrent(next);
    chapters.current[next]?.focus();
  }

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "mouse") return;
    swipeStart.current = { x: event.clientX, y: event.clientY };
  }

  function onPointerUp(event: PointerEvent<HTMLElement>) {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) <= Math.abs(dy)) return;
    setCurrent((index) => wrap(index + (dx < 0 ? 1 : -1)));
  }

  function onPointerCancel() {
    swipeStart.current = null;
  }

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Oceania at a glance"
      data-js={scripted ? "" : undefined}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
    >
      <div className="hero__slides" aria-live="polite">
        {shown.map((slide, index) => {
          const active = index === current;
          const first = index === 0;
          const Title = first ? "h1" : "p";
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${shown.length}`}
              className="hero__slide"
              data-active={active ? "true" : "false"}
              inert={!active}
            >
              <div className="hero__media" data-slot data-alt={slide.image.alt}>
                <Image
                  src={slide.image.src}
                  alt={slide.image.alt}
                  fill
                  sizes="100vw"
                  quality={60}
                  placeholder="blur"
                  loading={first ? "eager" : "lazy"}
                  fetchPriority={first ? "high" : "low"}
                  style={slide.focus ? { objectPosition: slide.focus } : undefined}
                />
              </div>
              <div className="container hero__content">
                <Title className="t-display hero__title">{slide.heading}</Title>
                <p className="lead hero__sentence">{slide.sentence}</p>
                <Button variant="primary" href={slide.cta.href} className="hero__action">
                  {slide.cta.label}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
      <div className="container hero__chapters">
        {scripted && count > 1 && (
          <ul className="hero__chapter-list">
            {slides.map((slide, index) => (
              <li key={slide.id}>
                <button
                  ref={(element) => {
                    chapters.current[index] = element;
                  }}
                  type="button"
                  className="hero__chapter"
                  aria-current={index === current ? "true" : undefined}
                  onClick={() => setCurrent(index)}
                  onKeyDown={onChapterKey}
                >
                  {slide.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
