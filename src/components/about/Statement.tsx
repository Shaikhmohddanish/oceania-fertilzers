import Image from "next/image";
import { Button } from "@/components/ui/Button";
import type { Img } from "@/content/types";

/**
 * The About page's hero: the photograph across the whole screen, and on it
 * the client's line, one sentence and one action, gathered at its base
 * over a scrim, as on the homepage. No visible breadcrumb: over the bright
 * sky it could not be read (the page's breadcrumb data stays for search).
 */
export function Statement({ title, sentence, image }: { title: string; sentence: string; image: Img }) {
  return (
    <section className="about-hero" aria-labelledby="about-title">
      <div className="about-hero__media" data-slot data-alt={image.alt}>
        <Image src={image.src} alt={image.alt} fill sizes="100vw" quality={60} placeholder="blur" loading="eager" fetchPriority="high" />
      </div>
      <div className="container about-hero__content">
        <div className="about-hero__text">
          <h1 id="about-title" className="t-display">
            {title}
          </h1>
          <p className="lead">{sentence}</p>
          <Button variant="primary" href="/products">
            Explore our products
          </Button>
        </div>
      </div>
    </section>
  );
}
