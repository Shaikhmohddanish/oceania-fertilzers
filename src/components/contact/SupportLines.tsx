import type { SupportLine } from "@/content/types";
import { telHref } from "@/lib/content";

/** The skeleton's agent and farmer support lines, each with its number and hours, in one panel. */
export function SupportLines({ lines }: { lines: SupportLine[] }) {
  if (lines.length === 0) return null;
  return (
    <div className="support-lines">
      {lines.map((line) => {
        const call = telHref(line.phone);
        return (
          <div key={line.label} className="support-line">
            <h3 className="support-line__label">{line.label}</h3>
            <p className="support-line__phone">
              {call ? (
                <a href={call} className="link">
                  {line.phone}
                </a>
              ) : (
                line.phone
              )}
            </p>
            <p className="support-line__hours">{line.hours}</p>
          </div>
        );
      })}
    </div>
  );
}
