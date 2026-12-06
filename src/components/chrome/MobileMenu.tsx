"use client";

import Link from "next/link";
import { useEffect, useRef, type MouseEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { isCurrent, MAIN_NAV, type NavProduct } from "./nav";

/**
 * The phone menu: a native disclosure, so it opens even before JavaScript
 * arrives. Its panel covers the page under the header and the page behind
 * holds still (CSS). JavaScript adds the rest: Escape closes it, choosing a
 * link or navigating closes it, and keyboard focus stays in the header.
 */
export function MobileMenu({ products, pathname }: { products: NavProduct[]; pathname: string }) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [pathname]);

  useEffect(() => {
    const details = menu.current;
    if (!details) return;
    const behind = () => [document.querySelector("main"), document.getElementById("site-footer")];
    const onToggle = () => {
      for (const element of behind()) if (element) element.inert = details.open;
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !details.open) return;
      details.open = false;
      details.querySelector("summary")?.focus();
    };
    details.addEventListener("toggle", onToggle);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      details.removeEventListener("toggle", onToggle);
      document.removeEventListener("keydown", onKeyDown);
      for (const element of behind()) if (element) element.inert = false;
    };
  }, []);

  function closeOnLink(event: MouseEvent<HTMLDivElement>) {
    if (menu.current && (event.target as HTMLElement).closest("a")) menu.current.open = false;
  }

  return (
    <details ref={menu} className="mobile-menu">
      <summary className="menu-button">
        <span className="menu-button__closed">
          <Icon name="menu" size={24} />
          Menu
        </span>
        <span className="menu-button__open">
          <Icon name="x" size={24} />
          Close
        </span>
      </summary>
      <div className="mobile-menu__panel" onClick={closeOnLink}>
        <nav aria-label="Menu">
          <ul className="mobile-menu__list">
            <li>
              <details className="mobile-menu__group">
                <summary className="mobile-menu__link">
                  Products
                  <Icon name="chevron-down" size={24} className="mobile-menu__chevron" />
                </summary>
                <ul className="mobile-menu__products">
                  {products.map((product) => (
                    <li key={product.slug}>
                      <Link href={`/products/${product.slug}`} className="mobile-menu__product">
                        {product.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/products" className="mobile-menu__product mobile-menu__all">
                      All products
                    </Link>
                  </li>
                </ul>
              </details>
            </li>
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="mobile-menu__link" aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button variant="primary" href="/contact" className="mobile-menu__action">
            Contact us
          </Button>
        </nav>
      </div>
    </details>
  );
}
