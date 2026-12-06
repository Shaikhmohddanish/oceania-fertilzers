import type { TimelineEvent } from "@/content/types";

/**
 * The company's milestones, earliest first: a track that scrolls sideways
 * on wide screens and a column on phones. Nothing until there are events.
 */
export function Timeline({ events }: { events: TimelineEvent[] }) {
  if (events.length === 0) return null;
  const sorted = [...events].sort((a, b) => a.year.localeCompare(b.year, "en", { numeric: true }));
  return (
    <div className="timeline-track" tabIndex={0} role="region" aria-label="Milestones, year by year">
      <ol className="timeline">
        {sorted.map((event) => (
          <li key={`${event.year}-${event.title}`} className="timeline__event">
            <p className="timeline__year">{event.year}</p>
            <h3 className="timeline__title">{event.title}</h3>
            {event.text && <p className="timeline__text">{event.text}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
