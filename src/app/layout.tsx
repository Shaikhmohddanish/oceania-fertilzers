import type { Metadata } from "next";
import { ContactBar } from "@/components/chrome/ContactBar";
import { Footer } from "@/components/chrome/Footer";
import { Header } from "@/components/chrome/Header";
import { categoryName, getProducts, getSite } from "@/lib/content";
import { SITE_URL } from "@/lib/env";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Oceania Fertilizers", template: "%s | Oceania Fertilizers" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const products = getProducts().map((product) => ({
    slug: product.slug,
    name: product.name,
    category: categoryName(product.category),
  }));

  return (
    <html lang="en" className={fontVariables}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header products={products} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <ContactBar site={getSite()} />
      </body>
    </html>
  );
}
