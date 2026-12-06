import { forwardRef } from "react";
import { TextLink } from "@/components/ui/TextLink";
import type { AnatomyPoint } from "@/content/types";

/**
 * The chosen point's insight, as a caption under the farmer on wide screens,
 * announced politely. Empty until a point is chosen. (Phones show the same
 * words under the chosen label instead.)
 */
export const AnatomyInsight = forwardRef<HTMLDivElement, { point: AnatomyPoint | null }>(function AnatomyInsight({ point }, ref) {
  return (
    <div ref={ref} className="anatomy__insight" role="status">
      {point && (
        <>
          <p className="anatomy__insight-label">{point.label}</p>
          <p className="anatomy__insight-text">
            {point.insight}
            {point.href && point.linkLabel && (
              <>
                {" "}
                <TextLink href={point.href}>{point.linkLabel}</TextLink>
              </>
            )}
          </p>
        </>
      )}
    </div>
  );
});
