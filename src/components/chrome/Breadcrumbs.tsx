import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export type Crumb = { name: string; href: string };

/** Where this page sits; the last crumb is the current page. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.href}>
              {last ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <>
                  <Link href={item.href} className="link">
                    {item.name}
                  </Link>
                  <Icon name="chevron-right" size={16} className="breadcrumbs__separator" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
