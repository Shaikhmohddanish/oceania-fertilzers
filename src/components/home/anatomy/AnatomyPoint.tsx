import type { CSSProperties } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { TextLink } from "@/components/ui/TextLink";
import type { AnatomyPoint as Point } from "@/content/types";

type Props = {
  point: Point;
  active: boolean;
  onToggle: () => void;
  onPreview: (id: string | null) => void;
};

/**
 * One of the fourteen points: a toggle named by the infographic's label, and
 * its insight. Without JavaScript every insight shows; with it, on a phone,
 * only the chosen one, under its label.
 */
export function AnatomyPoint({ point, active, onToggle, onPreview }: Props) {
  return (
    <li
      className="anatomy__item"
      data-side={point.side}
      data-active={active ? "" : undefined}
      style={{ "--label-y": point.labelY } as CSSProperties}
    >
      <button
        type="button"
        className="anatomy__point"
        data-point={point.id}
        data-motion={point.motion}
        aria-pressed={active}
        onClick={onToggle}
        onPointerEnter={() => onPreview(point.id)}
        onPointerLeave={() => onPreview(null)}
        onFocus={() => onPreview(point.id)}
        onBlur={() => onPreview(null)}
      >
        <span className="anatomy__icon">
          <Icon name={point.icon as IconName} size={20} />
        </span>
        <span className="anatomy__label">{point.label}</span>
      </button>
      <p className="anatomy__note" data-note={point.id}>
        {point.insight}
        {point.href && point.linkLabel && (
          <>
            {" "}
            <TextLink href={point.href}>{point.linkLabel}</TextLink>
          </>
        )}
      </p>
    </li>
  );
}
