import Image from "next/image";
import { ReadMore } from "@/components/products/ReadMore";
import type { Img } from "@/content/types";

/** #story, where the footer's "Why Oceania" lands: a photograph beside the story, its first paragraph showing and the rest behind "Read more". */
export function Story({ title, paragraphs, image }: { title: string; paragraphs: string[]; image: Img }) {
  return (
    <section id="story" className="section tone-paper story" aria-labelledby="story-title">
      <div className="container story__grid">
        <div className="story__media" data-slot data-alt={image.alt}>
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 60rem) 28rem, 100vw" placeholder="blur" className="story__image" />
        </div>
        <div className="story__body">
          <h2 id="story-title" className="t-section">
            {title}
          </h2>
          <div className="story__text">
            <ReadMore paragraphs={paragraphs} />
          </div>
        </div>
      </div>
    </section>
  );
}
