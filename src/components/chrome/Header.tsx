"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";
import { isCurrent, MAIN_NAV, type NavProduct } from "./nav";
import { ProductsMenu } from "./ProductsMenu";
import { Wordmark } from "./Wordmark";

/**
 * The sticky header (skeleton: "static even on scrolling"). On the home page
 * it sits see-through over the hero while the page rests at the top and turns
 * solid within the first scroll. CSS alone does that (a scroll timeline), so
 * it holds before JavaScript arrives; browsers without scroll timelines keep
 * the header solid.
 */
export function Header({ products }: { products: NavProduct[] }) {
  const pathname = usePathname();

  return (
    <header className="site-header" data-home={pathname === "/" ? "" : undefined}>
      <div className="container site-header__bar">
        <Wordmark />
        <nav aria-label="Main" className="site-nav">
          <ul className="site-nav__list">
            <li>
              <ProductsMenu products={products} />
            </li>
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="nav-link" aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Button variant="primary" size="sm" href="/contact" className="site-header__action">
          Contact us
        </Button>
        <MobileMenu products={products} pathname={pathname} />
      </div>
    </header>
  );
}
