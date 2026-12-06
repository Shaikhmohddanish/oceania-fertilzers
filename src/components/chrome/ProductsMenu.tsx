"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { cx } from "@/components/ui/cx";
import { Icon } from "@/components/ui/Icon";
import type { NavProduct } from "./nav";

/**
 * The header's product list. Native details/summary, so it opens without
 * JavaScript; with it, Escape and a click outside close it and focus returns.
 */
export function ProductsMenu({ products }: { products: NavProduct[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  // Close after navigating.
  useEffect(() => {
    ref.current?.removeAttribute("open");
  }, [pathname]);

  useEffect(() => {
    const details = ref.current;
    if (!details) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && details.open) {
        details.open = false;
        details.querySelector("summary")?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (details.open && !details.contains(event.target as Node)) details.open = false;
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const onProductsPage = pathname === "/products" || pathname.startsWith("/products/");

  return (
    <details ref={ref} className="products-menu">
      <summary className={cx("nav-link products-menu__trigger", onProductsPage && "is-current")}>
        Products
        <Icon name="chevron-down" size={16} className="products-menu__chevron" />
      </summary>
      <nav aria-label="Products" className="products-menu__panel">
        <ul>
          {products.map((product) => (
            <li key={product.slug}>
              <Link href={`/products/${product.slug}`} className="products-menu__link">
                <span className="products-menu__name">{product.name}</span>
                <span className="t-label">{product.category}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/products" className="link">
          All products
        </Link>
      </nav>
    </details>
  );
}
