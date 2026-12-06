import Image from "next/image";
import { Breadcrumbs, type Crumb } from "@/components/chrome/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import type { Campaign, Product } from "@/content/types";

/**
 * The skeleton's Halad Special banner, opening the testimonials page: the
 * farmer and his harvest beside the claim, one sentence and the actions,
 * then the four benefits and the product's specs beside its pack.
 */
export function CampaignHero({ campaign, product, crumbs }: { campaign: Campaign; product: Product; crumbs: Crumb[] }) {
  const pack = product.images[0];
  return (
    <section className="campaign tone-paper-2" aria-labelledby="campaign-title">
      <div className="container">
        <Breadcrumbs items={crumbs} />
        <div className="campaign__grid">
          <div className="campaign__media" data-slot data-alt={campaign.image.alt}>
            <Image
              src={campaign.image.src}
              alt={campaign.image.alt}
              sizes="(min-width: 48rem) 28rem, 100vw"
              placeholder="blur"
              loading="eager"
              fetchPriority="high"
              className="campaign__image"
            />
          </div>
          <div className="campaign__body">
            <h1 id="campaign-title" className="t-display-s">
              {campaign.headline}
            </h1>
            <p className="lead">{campaign.sentence}</p>
            <div className="campaign__actions">
              <Button variant="primary" href={`/contact?product=${product.slug}`}>
                Enquire about {product.name}
              </Button>
              <Button href={`/products/${product.slug}`}>See {product.name}</Button>
            </div>
            <ul className="campaign__benefits">
              {campaign.benefits.map((benefit) => (
                <li key={benefit.label}>
                  <span className="campaign__icon">
                    <Icon name={benefit.icon as IconName} size={20} />
                  </span>
                  {benefit.label}
                </li>
              ))}
            </ul>
            <div className="campaign__specs">
              {pack && <Image src={pack.src} alt="" sizes="72px" className="campaign__pack" />}
              <dl>
                {campaign.specs.map((spec) => (
                  <div key={spec.label}>
                    <dt className="t-label">{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
