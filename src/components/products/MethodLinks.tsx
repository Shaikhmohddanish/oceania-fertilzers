import Link from "next/link";
import type { ApplicationMethod } from "@/content/types";
import { METHOD_LABELS } from "@/lib/content";

/** Ways into the range by how a product is applied; only methods some product uses. */
export function MethodLinks({ methods, current }: { methods: ApplicationMethod[]; current?: ApplicationMethod }) {
  if (methods.length === 0) return null;
  const links = [{ href: "/products", label: "All products", active: !current }, ...methods.map((method) => ({ href: `/products/method/${method}`, label: METHOD_LABELS[method], active: method === current }))];
  return (
    <nav aria-label="Application methods" className="method-links">
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="chip" aria-current={link.active ? "page" : undefined}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
