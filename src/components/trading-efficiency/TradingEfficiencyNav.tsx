import Link from "next/link";

import { ArrowRight } from "@/components/icons";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { tradingEfficiencySection as section } from "@/content/trading-efficiency";

/**
 * The navy "Resources" box that closes every page in the
 * Trading Efficiency section, so the five pages read as one portal. The page
 * you are on is shown, not linked.
 */
export function TradingEfficiencyNav({ current }: { current: string }) {
  return (
    <nav
      id="resources"
      aria-labelledby="te-nav-title"
      className="scroll-mt-16 pt-[clamp(2.75rem,4.5vw,5.5rem)] pb-[clamp(3.5rem,6vw,7rem)]"
    >
      <div className="container-site">
        <div className="reveal rounded-media bg-navy px-[clamp(1.5rem,4.5vw,5.5rem)] py-[clamp(2.5rem,5vw,6rem)] text-white">
          <div className="grid gap-[clamp(1.25rem,2.4vw,3rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-end">
            <div>
              <Eyebrow tone="light">{section.eyebrow}</Eyebrow>
              <h2
                id="te-nav-title"
                className="heading-display mt-[clamp(1.5rem,2.6vw,3rem)] text-section text-balance"
              >
                {section.title}
              </h2>
            </div>
            <p className="text-body font-light text-pretty text-white/85">{section.body}</p>
          </div>

          <ul className="mt-[clamp(2rem,3.6vw,4rem)] grid grid-cols-2 gap-[clamp(0.75rem,1.4vw,1.5rem)] md:grid-cols-3 lg:grid-cols-5">
            {section.pages.map((page) => {
              const isCurrent = page.href === current;
              const tile =
                "flex min-h-[clamp(6rem,9vw,10rem)] w-full flex-col justify-between gap-4 rounded-xl border p-[clamp(1rem,1.6vw,1.75rem)]";
              const label = (
                <span className="heading-display text-[clamp(1.125rem,1.45vw,1.625rem)] text-pretty">
                  {page.label}
                </span>
              );
              return (
                <li key={page.href} className="flex">
                  {isCurrent ? (
                    <div aria-current="page" className={`${tile} border-orange bg-white/[0.08]`}>
                      {/* "You are here" marker: an orange dot in a ring, where the arrow sits on other tiles. */}
                      <span
                        aria-hidden
                        className="relative grid size-5 place-items-center self-end"
                      >
                        <span className="absolute inset-0 rounded-full border border-orange/70" />
                        <span className="size-2 rounded-full bg-orange" />
                      </span>
                      {label}
                      <span className="sr-only"> (current page)</span>
                    </div>
                  ) : (
                    <Link
                      href={page.href}
                      className={`${tile} group border-white/15 bg-white/[0.04] transition-colors hover:border-white/40 hover:bg-white/[0.08]`}
                    >
                      {"download" in page ? (
                        <svg
                          aria-hidden
                          viewBox="0 0 24 24"
                          className="size-5 self-end text-orange transition-transform duration-500 ease-out-expo group-hover:translate-y-0.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
                        </svg>
                      ) : (
                        <ArrowRight
                          aria-hidden
                          className="size-5 self-end text-orange transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
                        />
                      )}
                      {label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}
