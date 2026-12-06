import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MethodLinks } from "@/components/products/MethodLinks";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductsBanner } from "@/components/products/ProductsBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { getMethodsInUse, getProductsByMethod, isApplicationMethod, METHOD_LABELS } from "@/lib/content";
import { breadcrumbLd, itemListLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

// Only methods some product uses have a page; any other method is a 404.
export async function generateStaticParams() {
  return getMethodsInUse().map((method) => ({ method }));
}

async function methodFrom(params: PageProps<"/products/method/[method]">["params"]) {
  const { method } = await params;
  return isApplicationMethod(method) && getMethodsInUse().includes(method) ? method : null;
}

export async function generateMetadata({ params }: PageProps<"/products/method/[method]">): Promise<Metadata> {
  const method = await methodFrom(params);
  if (!method) return {};
  const label = METHOD_LABELS[method];
  return buildMetadata({
    path: `/products/method/${method}`,
    title: `${label} products`,
    description: `${label} products from Oceania Fertilizers: every input in the range you can apply by ${label.toLowerCase()}.`,
  });
}

export default async function MethodPage({ params }: PageProps<"/products/method/[method]">) {
  const method = await methodFrom(params);
  if (!method) notFound();
  const label = METHOD_LABELS[method];
  const products = getProductsByMethod(method);
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: label, href: `/products/method/${method}` },
  ];
  return (
    <>
      <ProductsBanner title={`${label} products`} sentence={`Every input in the range you can apply by ${label.toLowerCase()}.`} crumbs={crumbs} products={products} />
      <section className="section section--s tone-paper">
        <div className="container">
          <MethodLinks methods={getMethodsInUse()} current={method} />
          <ProductGrid products={products} title={`${label} products`} />
        </div>
      </section>
      <JsonLd data={itemListLd(products.map((product) => ({ name: product.name, href: `/products/${product.slug}` })))} />
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}
