"use client";

import { useId, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { useScripted } from "@/components/ui/hooks";

type FoldedListProps = {
  items: { key: string; node: ReactNode }[];
  /** How many show before the toggle: one row of the grid. */
  visible: number;
  moreLabel: string;
  lessLabel: string;
  className?: string;
};

/**
 * A list that shows its first row and keeps the rest one tap away, the
 * results' version of Read more ("focused choices + detail on demand").
 * Without JavaScript every item shows.
 */
export function FoldedList({ items, visible, moreLabel, lessLabel, className }: FoldedListProps) {
  const [open, setOpen] = useState(false);
  const scripted = useScripted();
  const id = useId();
  const long = items.length > visible;
  const folded = scripted && long && !open;

  return (
    <>
      <ul id={id} className={className}>
        {items.map((item, index) => (
          <li key={item.key} hidden={folded && index >= visible}>
            {item.node}
          </li>
        ))}
      </ul>
      {scripted && long && (
        <button type="button" className="read-more__toggle folded-list__toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen((value) => !value)}>
          {open ? lessLabel : moreLabel}
          <Icon name="chevron-down" size={20} className="read-more__chevron" />
        </button>
      )}
    </>
  );
}
