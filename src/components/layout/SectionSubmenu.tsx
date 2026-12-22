/**
 * "On this page" menu under a page hero: jumps to each section of the page.
 * Anchors only. It stays pinned just below the site header while you scroll
 * (the header sets --header-offset; the header itself never hides).
 */
export function SectionSubmenu({ items }: { items: readonly { label: string; href: string }[] }) {
  return (
    <nav
      aria-label="On this page"
      className="sticky top-[var(--header-offset,0px)] z-30 border-b border-line bg-white transition-[top] duration-500 ease-out-expo"
    >
      <div className="container-site flex items-center gap-x-[clamp(1.25rem,2.6vw,3rem)]">
        <ul className="flex min-w-0 gap-x-[clamp(1.25rem,2.6vw,3rem)] gap-y-1 overflow-x-auto py-[clamp(0.75rem,1.2vw,1.25rem)] text-body-sm font-medium whitespace-nowrap">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-flex h-11 items-center border-b-2 border-transparent text-copy transition-colors hover:border-orange hover:text-orange-ink focus-visible:border-orange"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
