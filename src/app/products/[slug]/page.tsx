import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/chrome/Breadcrumbs";
import { CallbackButton } from "@/components/contact/CallbackButton";
import { VideoSlider } from "@/components/home/VideoSlider";
import { MoreProducts } from "@/components/products/MoreProducts";
import { ProductSpecs } from "@/components/products/ProductSpecs";
import { ReadMore } from "@/components/products/ReadMore";
import { ResultCard } from "@/components/results/ResultCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { getMoreProducts, getProduct, getProducts, getResultsForProduct, getSite, getStories, telHref, whatsappHref } from "@/lib/content";
import { breadcrumbLd, productLd, videosLd } from "@/lib/jsonld";
import { absoluteUrl, buildMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return getProducts().map((product) => ({ slug: product.slug }));
}

async function productFrom(params: PageProps<"/products/[slug]">["params"]) {
  const { slug } = await params;
  return getProduct(slug) ?? null;
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await productFrom(params);
  if (!product) return {};
  return buildMetadata({
    path: `/products/${product.slug}`,
    title: product.name,
    description: `${product.name} by Oceania Fertilizers: ${product.summary.charAt(0).toLowerCase()}${product.summary.slice(1)}`,
    image: `/products/${product.slug}/opengraph-image`,
  });
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = await productFrom(params);
  if (!product) notFound();
  const results = getResultsForProduct(product.slug);
  const stories = getStories({ product: product.slug });
  const contacts = getSite().contacts;
  const whatsapp = whatsappHref(contacts?.whatsapp, `Hello, I would like to know more about ${product.name}.`);
  const call = telHref(contacts?.phone);
  const [image] = product.images;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: product.name, href: `/products/${product.slug}` },
  ];

  return (
    <>
      <section className="pdp" aria-labelledby="product-title">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <div className="pdp__grid">
            <div className="pdp__media">
              {image && <Image src={image.src} alt={image.alt} sizes="(min-width: 60rem) 45vw, 100vw" loading="eager" fetchPriority="high" placeholder="blur" className="pdp__image" />}
            </div>
            <div className="pdp__body">
              <h1 id="product-title" className="t-display-s">
                {product.name}
              </h1>
              <p className="lead">{product.summary}</p>
              <div className="pdp__actions">
                {/* Direct ordering is a callback: the team calls to take the order (no cart, no prices). */}
                <CallbackButton
                  label={`Order ${product.name}`}
                  title={`Order ${product.name}`}
                  intro="Leave your number and our team will call to take your order."
                  interest="order"
                  product={product.name}
                  fallbackHref={`/contact?product=${product.slug}`}
                  fallback={{ call: call ?? undefined, whatsapp: whatsapp ?? undefined }}
                  variant="primary"
                />
                <Button href={`/contact?product=${product.slug}`}>Ask a question</Button>
                {whatsapp && <Button href={whatsapp}>Ask on WhatsApp</Button>}
              </div>
              <ProductSpecs product={product} />
              <div className="pdp__description">
                <p className="t-label">Product description</p>
                <ReadMore paragraphs={product.description} />
              </div>
            </div>
          </div>
        </div>
      </section>
      {results.length > 0 && (
        <section className="section tone-paper-2" aria-labelledby="results-title">
          <div className="container">
            <h2 id="results-title" className="t-section section-head">
              Product results: before and after
            </h2>
            <ul className={results.length === 1 ? "results-grid results-grid--single" : results.length === 2 ? "results-grid results-grid--pair" : "results-grid"}>
              {results.map((result) => (
                <li key={result.id}>
                  <ResultCard result={result} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {stories.length > 0 && <VideoSlider title="Farmer testimonial videos" stories={stories} />}
      <MoreProducts products={getMoreProducts(product)} />
      <JsonLd data={productLd(product, image ? absoluteUrl(image.src.src) : undefined)} />
      <JsonLd data={breadcrumbLd(crumbs)} />
      {videosLd(stories).map((video) => (
        <JsonLd key={video.embedUrl} data={video} />
      ))}
    </>
  );
}
