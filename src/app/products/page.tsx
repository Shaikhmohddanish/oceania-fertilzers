import type { Metadata } from "next";
import { MethodLinks } from "@/components/products/MethodLinks";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductsBanner } from "@/components/products/ProductsBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { getMethodsInUse, getProducts } from "@/lib/content";
import { breadcrumbLd, itemListLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  path: "/products",
  title: "Products",
  description: "Biostimulants, biofertilizers, mycorrhiza and soil nutrition from Oceania Fertilizers, for every stage of the crop.",
});

const CRUMBS = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
];

export default function ProductsPage() {
  const products = getProducts();
  return (
    <>
      <ProductsBanner title="Our products" sentence="Biostimulants, biofertilizers and soil nutrition for every stage of the crop." crumbs={CRUMBS} products={products} />
      <section className="section section--s tone-paper">
        <div className="container">
          <MethodLinks methods={getMethodsInUse()} />
          <ProductGrid products={products} />
        </div>
      </section>
      <JsonLd data={itemListLd(products.map((product) => ({ name: product.name, href: `/products/${product.slug}` })))} />
      <JsonLd data={breadcrumbLd(CRUMBS)} />
    </>
  );
}
