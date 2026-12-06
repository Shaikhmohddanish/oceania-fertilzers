import { Fragment } from "react";
import { TextLink } from "@/components/ui/TextLink";
import { photoCredits } from "@/content/credits";
import { categoriesInUse, getPosts } from "@/lib/blog";
import { getMethodsInUse, getSite } from "@/lib/content";
import { footerLinks, socialLinks } from "./footer-links";
import { NewsletterForm } from "./NewsletterForm";
import { Wordmark } from "./Wordmark";

async function copyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

/** The skeleton's footer: index columns on the green ink band, with the newsletter. */
export async function Footer() {
  const site = getSite();
  const columns = footerLinks({
    methodsInUse: getMethodsInUse(),
    blogCategoriesInUse: categoriesInUse(),
    blogPosts: getPosts().map((post) => post.slug),
    site,
  });
  const social = socialLinks(site);
  const year = await copyrightYear();

  return (
    <footer id="site-footer" className="site-footer tone-ink">
      <div className="container">
        <div className="site-footer__top">
          <div>
            <Wordmark />
            <p className="site-footer__tagline">{site.tagline}</p>
          </div>
          <div className="site-footer__newsletter">
            <NewsletterForm />
            {site.whatsappChannelUrl && <TextLink href={site.whatsappChannelUrl}>Join our WhatsApp channel</TextLink>}
          </div>
        </div>

        <nav aria-label="Footer" className="site-footer__columns">
          {columns.map((column) => {
            const headingId = `footer-${column.title.toLowerCase()}`;
            return (
              <div key={column.title}>
                <p id={headingId} className="site-footer__heading">
                  {column.title}
                </p>
                <ul aria-labelledby={headingId}>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <TextLink href={link.href} className="site-footer__link">
                        {link.label}
                      </TextLink>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </nav>

        {social.length > 0 && (
          <ul aria-label="Oceania on social media" className="site-footer__social">
            {social.map((link) => (
              <li key={link.label}>
                <TextLink href={link.href}>{link.label}</TextLink>
              </li>
            ))}
          </ul>
        )}

        <div className="site-footer__legal">
          <p>&copy; {year} Oceania Fertilizers</p>
          <TextLink href="/privacy">Privacy</TextLink>
        </div>
        {photoCredits.length > 0 && (
          <p className="site-footer__credits" data-credits>
            Photographs:{" "}
            {photoCredits.map((credit, index) => (
              <Fragment key={credit.file}>
                {index > 0 && ", "}
                <TextLink href={credit.href}>{credit.author}</TextLink> ({credit.license})
              </Fragment>
            ))}
            , via Wikimedia Commons.
          </p>
        )}
      </div>
    </footer>
  );
}
