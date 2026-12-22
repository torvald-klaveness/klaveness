"use client";

/**
 * "On this page" menu under a page hero: jumps to each section of the page.
 * Anchors only. It stays at the top of the screen while you scroll: just below
 * the site header when that is showing, at the very top when the header tucks away
 * (the header sets --header-offset). While the header is tucked away, a "Menu"
 * button at the left brings it back without scrolling up.
 */
export function SectionSubmenu({ items }: { items: readonly { label: string; href: string }[] }) {
  return (
    <nav
      aria-label="On this page"
      className="sticky top-[var(--header-offset,0px)] z-30 border-b border-line bg-white transition-[top] duration-500 ease-out-expo"
    >
      <div className="container-site flex items-center gap-x-[clamp(1.25rem,2.6vw,3rem)]">
        {/* Only shown while the site header is tucked away (the header sets data-header-hidden). */}
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("show-site-header"))}
          className="hidden h-11 shrink-0 items-center gap-2 border-r border-line pr-[clamp(1.25rem,2.6vw,3rem)] text-body-sm font-medium text-copy transition-colors hover:text-orange-ink [html[data-header-hidden=true]_&]:inline-flex"
        >
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          Menu<span className="sr-only"> (show the main navigation)</span>
        </button>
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
