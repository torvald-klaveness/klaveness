import type { Metadata } from "next";

import { PageHero } from "@/components/layout/PageHero";
import { SectionSubmenu } from "@/components/layout/SectionSubmenu";
import {
  Paragraphs,
  Photo,
  SectionIntro,
  sectionY,
  split,
} from "@/components/sustainability/blocks";
import { DiscoveryLoop } from "@/components/trading-efficiency/DiscoveryLoop";
import { ReportCta } from "@/components/trading-efficiency/ReportCta";
import { TradingEfficiencyNav } from "@/components/trading-efficiency/TradingEfficiencyNav";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { CountUp } from "@/components/ui/CountUp";
import { RichText } from "@/components/ui/RichText";
import {
  tradingEfficiencyPage as page,
  tradingEfficiencySubmenu,
} from "@/content/trading-efficiency";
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

export default function TradingEfficiencyPage() {
  const { hero, intro, whyItMatters, opportunity, whyNow, approach } = page;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        statement={hero.statement}
        image={hero.image}
        nextId="intro"
        imagePosition="50% 30%"
        quality={90}
      />

      <SectionSubmenu items={tradingEfficiencySubmenu} />

      {/* Introduction */}
      <section
        id="intro"
        aria-labelledby="intro-title"
        className={`scroll-mt-40 ${sectionY} pt-[clamp(3rem,5.5vw,6.5rem)]`}
      >
        <div className={`container-site items-center ${split.textImage}`}>
          <div className="reveal">
            <SectionIntro id="intro-title" eyebrow={intro.eyebrow} statement={intro.statement} />
            <Paragraphs
              items={intro.paragraphs}
              className="mt-[clamp(1.25rem,2vw,2.25rem)] space-y-[1.15em]"
            />
          </div>
          <Photo image={intro.image} alt={intro.imageAlt} sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
      </section>

      {/* Why it matters */}
      <section
        id="why-it-matters"
        aria-labelledby="why-it-matters-title"
        className={`scroll-mt-40 ${sectionY}`}
      >
        <div className="container-site">
          {/* Label and title on the left, text on the right (as "Why we exist" on About us). */}
          <div className="grid gap-[clamp(1.25rem,2.4vw,3rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:gap-[5.3%]">
            <SectionIntro
              id="why-it-matters-title"
              eyebrow={whyItMatters.eyebrow}
              title={whyItMatters.title}
              className="reveal"
            />
            <Paragraphs
              items={whyItMatters.paragraphs}
              className="reveal reveal-delay-1 space-y-[1.15em]"
            />
          </div>
        </div>
      </section>

      {/* The opportunity — text with the two headline figures */}
      <section
        id="the-opportunity"
        aria-labelledby="opportunity-title"
        className={`scroll-mt-40 ${sectionY}`}
      >
        <div className={`container-site items-start ${split.textImage}`}>
          <div className="reveal">
            <SectionIntro
              id="opportunity-title"
              eyebrow={opportunity.eyebrow}
              title={opportunity.title}
            />
            <div className="mt-[clamp(1.25rem,2vw,2.25rem)] space-y-[1.15em] text-body font-light text-pretty text-copy">
              {opportunity.paragraphs.map((line, index) => (
                <p key={index}>
                  <RichText line={line} />
                </p>
              ))}
            </div>
            <p className="mt-[clamp(1rem,1.6vw,1.5rem)] text-body-sm font-light text-pretty text-ink-muted">
              {opportunity.caveat}
            </p>
            {opportunity.report ? (
              <ArrowLink
                href={opportunity.report.href}
                external={opportunity.report.href.startsWith("http")}
                className="mt-[clamp(1.5rem,2.6vw,3rem)]"
              >
                {opportunity.report.label}
              </ArrowLink>
            ) : null}
          </div>

          <dl className="reveal reveal-delay-1 grid divide-y divide-white/15 rounded-media bg-navy p-[clamp(1.5rem,3.2vw,3.75rem)] text-white">
            {opportunity.figures.map((figure) => (
              <div
                key={figure.label}
                className="flex flex-col-reverse gap-2 py-[clamp(1.25rem,2.6vw,3rem)] first:pt-0 last:pb-0"
              >
                <dt className="text-body-sm font-light text-pretty text-white/80">
                  {figure.label}
                </dt>
                <dd className="heading-display text-[clamp(2.75rem,5.2vw,6rem)] leading-none whitespace-nowrap text-white">
                  {"value" in figure ? (
                    <CountUp value={figure.value} prefix={figure.prefix} suffix={figure.suffix} />
                  ) : (
                    figure.display
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Why now */}
      <section id="why-now" aria-labelledby="why-now-title" className={`scroll-mt-40 ${sectionY}`}>
        <div className={`container-site items-center ${split.imageText}`}>
          <Photo
            image={whyNow.image}
            alt={whyNow.imageAlt}
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <div className="reveal">
            <SectionIntro id="why-now-title" eyebrow={whyNow.eyebrow} title={whyNow.title} />
            <Paragraphs
              items={whyNow.paragraphs}
              className="mt-[clamp(1.25rem,2vw,2.25rem)] space-y-[1.15em]"
            />
          </div>
        </div>
      </section>

      {/* Our approach */}
      <section
        id="our-approach"
        aria-labelledby="approach-title"
        className={`scroll-mt-40 ${sectionY}`}
      >
        <div className="container-site">
          <div className={`items-center ${split.textImage}`}>
            <div className="reveal">
              <SectionIntro id="approach-title" eyebrow={approach.eyebrow} title={approach.title} />
              <Paragraphs
                items={approach.paragraphs}
                className="mt-[clamp(1.25rem,2vw,2.25rem)] space-y-[1.15em]"
              />
            </div>
            <Photo
              image={approach.image}
              alt={approach.imageAlt}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>

          {/* Our way of working: See, Try, Learn, Build, as a loop. */}
          <div className="mt-[clamp(3.5rem,6vw,7rem)]">
            <DiscoveryLoop steps={approach.loop.steps} />
          </div>
        </div>
      </section>

      <ReportCta />
      <TradingEfficiencyNav current={page.href} />
    </>
  );
}
