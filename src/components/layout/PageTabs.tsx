"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Tab = { label: string; href: string; emphasis?: boolean };

/**
 * Sub-menu for a section whose sub-pages are separate routes (Transparency,
 * the Trading Efficiency Hub). It is pinned under the site header, so you can
 * move between the pages without losing it. Pass `id` when each page has its
 * own hero: the links then jump straight to the sub-menu on the next page.
 */
export function PageTabs({
  label,
  items,
  id,
}: {
  label: string;
  items: readonly Tab[];
  id?: string;
}) {
  const pathname = usePathname();

  return (
    <nav
      id={id}
      aria-label={label}
      className="sticky top-[var(--header-offset,0px)] z-30 scroll-mt-[var(--header-offset,4.5rem)] border-b border-line bg-white transition-[top] duration-500 ease-out-expo"
    >
      <div className="container-site">
        <ul className="flex min-w-0 gap-x-[clamp(1.25rem,2.6vw,3rem)] overflow-x-auto py-[clamp(0.75rem,1.2vw,1.25rem)] text-body-sm font-medium whitespace-nowrap">
          {items.map((item) => {
            const current = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={id ? `${item.href}#${id}` : item.href}
                  aria-current={current ? "page" : undefined}
                  className={`inline-flex h-11 items-center border-b-2 transition-colors hover:border-orange hover:text-orange-ink focus-visible:border-orange ${
                    item.emphasis ? "font-semibold" : ""
                  } ${current ? "border-orange text-orange-ink" : "border-transparent text-copy"}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
