"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useScripted } from "@/components/ui/hooks";

/** Text this long, or more than one paragraph, starts folded. */
const LONG = 280;


/**
 * A product description that starts folded to a few lines, with the skeleton's
 * "load more" toggle. The whole text is always in the page; without
 * JavaScript it simply shows in full.
 */
export function ReadMore({ paragraphs }: { paragraphs: string[] }) {
  const [open, setOpen] = useState(false);
  const scripted = useScripted();
  const id = useId();
  const long = paragraphs.length > 1 || paragraphs.join(" ").length > LONG;
  const folded = scripted && long && !open;
  const text = useRef<HTMLDivElement>(null);

  // While folded, paragraphs after the first are hidden until found: out of
  // view but still in the page, and find-in-page reveals them (and unfolds).
  // Set directly because React renders hidden="until-found" as plain hidden.
  useEffect(() => {
    const element = text.current;
    if (!element) return;
    [...element.children].forEach((paragraph, index) => {
      if (folded && index > 0) paragraph.setAttribute("hidden", "until-found");
      else paragraph.removeAttribute("hidden");
    });
  }, [folded]);

  useEffect(() => {
    const element = text.current;
    if (!element) return;
    const unfold = () => setOpen(true);
    element.addEventListener("beforematch", unfold);
    return () => element.removeEventListener("beforematch", unfold);
  }, []);

  return (
    <div className="read-more">
      <div ref={text} id={id} className="read-more__text" data-folded={folded ? "" : undefined}>
        {paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 48)}>{paragraph}</p>
        ))}
      </div>
      {scripted && long && (
        <button type="button" className="read-more__toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen((value) => !value)}>
          {open ? "Read less" : "Read more"}
          <Icon name="chevron-down" size={20} className="read-more__chevron" />
        </button>
      )}
    </div>
  );
}
