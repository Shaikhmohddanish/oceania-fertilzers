"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { useScripted } from "@/components/ui/hooks";
import { Icon } from "@/components/ui/Icon";
import type { Img } from "@/content/types";

type Photo = Img & { label: string };

const START = 50;
const STEP = 5;
const clamp = (value: number) => Math.min(100, Math.max(0, value));
const KEYS: Record<string, (value: number) => number> = {
  ArrowRight: (value) => value + STEP,
  ArrowUp: (value) => value + STEP,
  ArrowLeft: (value) => value - STEP,
  ArrowDown: (value) => value - STEP,
  Home: () => 0,
  End: () => 100,
};

/**
 * A before/after comparison in the Compare style: with a mouse the line
 * follows the pointer across the photo and returns to the middle when it
 * leaves; on a touch screen it moves under a pressed finger (so a scrolling
 * thumb never drags it); the arrow keys move the handle. Without JavaScript
 * the two photographs sit side by side, each labelled.
 */
export function BeforeAfter({ before, after, sizes = "(min-width: 60rem) 33vw, 100vw" }: { before: Photo; after: Photo; sizes?: string }) {
  const [value, setValue] = useState(START);
  const scripted = useScripted();
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const ratio = `${before.src.width} / ${before.src.height}`;

  if (!scripted) {
    return (
      <div className="compare-pair">
        {[before, after].map((photo) => (
          <figure key={photo.label} className="compare-pair__figure" style={{ aspectRatio: ratio }}>
            <Image className="compare__image" src={photo.src} alt={photo.alt} fill sizes={sizes} />
            <figcaption className="compare__label compare__label--before">{photo.label}</figcaption>
          </figure>
        ))}
      </div>
    );
  }

  function follow(clientX: number) {
    const box = frame.current?.getBoundingClientRect();
    if (box && box.width > 0) setValue(clamp(Math.round(((clientX - box.left) / box.width) * 100)));
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    dragging.current = true;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    follow(event.clientX);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" || dragging.current) follow(event.clientX);
  }

  function onPointerLeave(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && !dragging.current) setValue(START);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const move = KEYS[event.key];
    if (!move) return;
    event.preventDefault();
    setValue((current) => clamp(move(current)));
  }

  return (
    <div
      ref={frame}
      className="compare"
      style={{ aspectRatio: ratio, "--split": `${value}%` } as CSSProperties}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Image className="compare__image" src={after.src} alt={after.alt} fill sizes={sizes} />
      <div className="compare__before">
        <Image className="compare__image" src={before.src} alt={before.alt} fill sizes={sizes} />
      </div>
      <span className="compare__label compare__label--before" aria-hidden="true">
        {before.label}
      </span>
      <span className="compare__label compare__label--after" aria-hidden="true">
        {after.label}
      </span>
      <div
        className="compare__handle"
        role="slider"
        tabIndex={0}
        aria-label="Before and after"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-valuetext={`${value}% showing ${before.label.toLowerCase()}`}
        onKeyDown={onKeyDown}
      >
        <span className="compare__grip">
          <Icon name="ellipsis-vertical" size={16} />
        </span>
      </div>
    </div>
  );
}
