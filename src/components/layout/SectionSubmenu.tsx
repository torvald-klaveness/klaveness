/**
 * "On this page" menu under a page hero: jumps to each section of the page.
 * Anchors only, in the same type and orange underline as the main menu (SiteHeader).
 * It stays pinned just below the site header while you scroll
 * (the header sets --header-offset; the header itself never hides).
 */
export function SectionSubmenu({ items }: { items: readonly { label: string; href: string }[] }) {
  return (
    <nav
      aria-label="On this page"
      className="sticky top-[var(--header-offset,0px)] z-30 border-b border-line bg-white transition-[top] duration-500 ease-out-expo"
    >
      <div className="container-site flex items-center gap-x-[clamp(1.25rem,2.6vw,3rem)]">
        <ul className="flex min-w-0 gap-x-[clamp(1.25rem,2.6vw,3rem)] gap-y-1 overflow-x-auto py-[clamp(0.75rem,1.2vw,1.25rem)] whitespace-nowrap">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group/tab relative inline-flex h-11 items-center text-[clamp(0.875rem,0.9375vw,1.125rem)] font-medium text-ink outline-offset-4"
              >
                {item.label}
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-orange transition-transform duration-500 ease-out-expo group-hover/tab:scale-x-100 group-focus-visible/tab:scale-x-100"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
