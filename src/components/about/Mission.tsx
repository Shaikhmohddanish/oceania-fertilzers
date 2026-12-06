import { ReadMore } from "@/components/products/ReadMore";
import { Button } from "@/components/ui/Button";

type MissionProps = { statement: string; sentences: string[]; action: { label: string; href: string } };

/**
 * #mission, where the footer's "Vision & mission" lands: the heading beside
 * the client's line, the first sentence with the rest behind "Read more",
 * and an action.
 */
export function Mission({ statement, sentences, action }: MissionProps) {
  return (
    <section id="mission" className="section tone-paper-2 mission" aria-labelledby="mission-title">
      <div className="container mission__grid">
        <h2 id="mission-title" className="t-section">
          Our mission
        </h2>
        <div className="mission__body">
          <p className="t-title mission__statement">{statement}</p>
          <ReadMore paragraphs={sentences} />
          <Button href={action.href}>{action.label}</Button>
        </div>
      </div>
    </section>
  );
}
