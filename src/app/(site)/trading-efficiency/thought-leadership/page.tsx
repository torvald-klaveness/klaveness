import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { PageHero } from "@/components/layout/PageHero";
import { PageTabs } from "@/components/layout/PageTabs";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { Paragraphs, SectionIntro, sectionY } from "@/components/sustainability/blocks";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { people } from "@/content/leadership";
import { tradingEfficiencyHub } from "@/content/trading-efficiency";
import { thoughtLeadershipPage as page } from "@/content/trading-efficiency-stories";
import { formatNewsDate } from "@/lib/news/shared";
import { sharedOpenGraph } from "@/lib/metadata";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: page.href },
  openGraph: {
    ...sharedOpenGraph,
    title: page.meta.title,
    description: page.meta.description,
    url: page.href,
  },
};

/** Source and date on one line, as the news cards do. */
function Byline({ source, date, label }: { source: string; date: string; label?: string }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-eyebrow font-medium uppercase">
      <span className="text-orange-ink">{source}</span>
      <span aria-hidden className="h-px w-[clamp(1.25rem,1.6vw,1.75rem)] bg-orange" />
      <time dateTime={date} className="text-ink-muted">
        {label ?? formatNewsDate(date)}
      </time>
    </p>
  );
}

export default function ThoughtLeadershipPage() {
  const { hero, insights, media } = page;

  return (
    <>
      <ScrollToTop />
      <PageHero
        eyebrow={hero.eyebrow}
        statement={hero.statement}
        image={hero.image}
        nextId="insights"
        imagePosition="50% 50%"
        quality={90}
      />

      <PageTabs label="Trading Efficiency Hub" items={tradingEfficiencyHub.pages} />

      {/* Published insights: our own research and articles */}
      <section
        id="insights"
        aria-labelledby="insights-title"
        className={`scroll-mt-40 ${sectionY} pt-[clamp(3rem,5.5vw,6.5rem)]`}
      >
        <div className="container-site">
          <div className="reveal max-w-[52rem]">
            <SectionIntro id="insights-title" eyebrow={insights.eyebrow} title={insights.title} />
            <Paragraphs items={[insights.lead]} className="mt-[clamp(1.25rem,2vw,2.25rem)]" />
          </div>

          {/* One wide card per insight: picture beside the text, the whole card clickable. */}
          <ul className="mt-[clamp(2.5rem,4.4vw,5rem)] space-y-[clamp(1rem,2vw,2rem)]">
            {insights.items.map((item, i) => {
              const external = item.link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {};
              return (
                <li
                  key={item.title}
                  className={`reveal ${i ? `reveal-delay-${Math.min(i, 2)}` : ""}`}
                >
                  <Link
                    href={item.link.href}
                    {...external}
                    className="group grid overflow-hidden rounded-media bg-panel text-copy md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
                  >
                    <span
                      className={`relative block aspect-[16/10] overflow-hidden ${item.contain ? "bg-mist" : ""} md:aspect-auto md:min-h-[clamp(16rem,22vw,22rem)]`}
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        placeholder={item.contain ? "empty" : "blur"}
                        sizes="(min-width: 768px) 45vw, 100vw"
                        className={`transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04] ${
                          item.contain
                            ? "object-contain p-[clamp(1.5rem,3vw,3rem)]"
                            : "object-cover"
                        }`}
                      />
                    </span>
                    <span className="flex flex-col p-[clamp(1.5rem,3vw,3.5rem)]">
                      <Byline source={item.source} date={item.date} />
                      <span className="heading-display mt-[clamp(1rem,1.6vw,1.5rem)] block text-card text-pretty">
                        {item.title}
                      </span>
                      <span className="mt-[clamp(0.75rem,1.2vw,1.25rem)] block text-body font-light text-pretty">
                        {item.summary}
                      </span>
                      {/* Same look as ArrowLink (the whole card is the link, so it can't nest one). */}
                      <span className="mt-auto inline-flex items-center gap-[clamp(0.75rem,1.4vw,1.75rem)] pt-[clamp(1.5rem,2.4vw,2.5rem)] text-label font-semibold text-copy">
                        <span className="relative">
                          {item.link.label}
                          <span
                            aria-hidden
                            className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 ease-out-expo group-hover:scale-x-100"
                          />
                        </span>
                        {item.link.external ? (
                          <ArrowUpRight aria-hidden className="size-[1.1em] shrink-0 text-orange" />
                        ) : (
                          <ArrowRight
                            aria-hidden
                            className="size-[1.1em] shrink-0 text-orange transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
                          />
                        )}
                        {item.link.external ? (
                          <span className="sr-only"> (opens in a new tab)</span>
                        ) : null}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* In the media: headlines, with a short summary and who spoke */}
      {media.items.length ? (
        <section id="in-the-media" aria-labelledby="media-title" className={`${sectionY} pb-[clamp(3.5rem,6vw,7rem)]`}>
          <div className="container-site">
            <div className="reveal max-w-[52rem]">
              <SectionIntro id="media-title" eyebrow={media.eyebrow} title={media.title} />
              <Paragraphs items={[media.lead]} className="mt-[clamp(1.25rem,2vw,2.25rem)]" />
            </div>

            <ul className="mt-[clamp(2.5rem,4.4vw,5rem)] border-b border-grey-50/70">
              {media.items.map((item) => (
                <li
                  key={item.href}
                  className="reveal grid gap-x-[5.3%] gap-y-3 border-t border-grey-50/70 py-[clamp(1.5rem,2.6vw,3rem)] md:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)]"
                >
                  <div>
                    <Byline source={item.outlet} date={item.date} label={item.dateLabel} />
                    {/* Who spoke, with their portrait from the Leadership page. */}
                    <div className="mt-[clamp(1rem,1.6vw,1.5rem)] flex items-center gap-[clamp(0.75rem,1.2vw,1.125rem)]">
                      <Image
                        src={people[item.person].image}
                        alt=""
                        sizes="72px"
                        className="size-[clamp(3.5rem,4.4vw,4.5rem)] shrink-0 rounded-full bg-mist object-cover object-top"
                      />
                      <p className="text-body-sm font-light text-pretty text-ink-muted">
                        {item.people}
                      </p>
                    </div>
                  </div>
                  <div>
                    <h3 className="heading-display text-card text-pretty text-copy">
                      {item.headline}
                    </h3>
                    <p className="mt-[clamp(0.5rem,0.9vw,1rem)] text-body font-light text-pretty text-copy">
                      {item.summary}
                    </p>
                    {item.quote ? (
                      <blockquote className="mt-[clamp(1rem,1.6vw,1.5rem)] border-l-2 border-orange pl-[clamp(1rem,1.6vw,1.5rem)] font-serif text-quote font-light text-pretty text-copy">
                        <p>“{item.quote}”</p>
                      </blockquote>
                    ) : null}
                    <ArrowLink
                      href={item.href}
                      external
                      srContext={`: ${item.headline}`}
                      className="mt-[clamp(1rem,1.6vw,1.5rem)]"
                    >
                      {item.paywalled
                        ? `Read on ${item.outlet} (subscription)`
                        : `Read on ${item.outlet}`}
                    </ArrowLink>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
