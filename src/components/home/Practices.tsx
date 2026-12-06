import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";
import { TextLink } from "@/components/ui/TextLink";
import type { Practice, PracticesSection } from "@/content/types";

/**
 * Skeleton section 8, "Small changes. Big impact.": a photograph beside the
 * five practices, each linking to its guide once the guide is published and
 * to the blog until then.
 */
export function Practices({ section, items, posts }: { section: PracticesSection; items: Practice[]; posts: { slug: string }[] }) {
  const published = new Set(posts.map((post) => post.slug));
  const guide = (slug: string) => (published.has(slug) ? `/blog/${slug}` : "/blog");

  return (
    <section className="section tone-paper practices" aria-labelledby="practices-title">
      <div className="container practices__grid">
        <div className="practices__media" data-slot data-alt={section.image.alt}>
          <Image src={section.image.src} alt={section.image.alt} fill sizes="(min-width: 60rem) 40vw, 100vw" placeholder="blur" />
        </div>
        <div className="practices__body">
          <h2 id="practices-title" className="t-section">
            {section.title}
          </h2>
          <p className="lead practices__lead">{section.lead}</p>
          <ul className="practices__list">
            {items.map((practice) => (
              <li key={practice.id} className="practice">
                <Icon name={practice.icon as IconName} size={20} className="practice__icon" />
                <div className="practice__body">
                  <Link href={guide(practice.postSlug)} className="practice__link">
                    {practice.title}
                  </Link>
                  <p className="practice__text">{practice.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <TextLink href={section.action.href} className="practices__action">
            {section.action.label}
          </TextLink>
        </div>
      </div>
    </section>
  );
}
