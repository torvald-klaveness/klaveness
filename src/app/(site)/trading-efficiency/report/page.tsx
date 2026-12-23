import type { Metadata } from "next";

import { HubSpotForm } from "@/components/forms/HubSpotForm";
import { PageHero } from "@/components/layout/PageHero";
import { PageTabs } from "@/components/layout/PageTabs";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import {
  Paragraphs,
  Photo,
  SectionIntro,
  SubHeading,
  sectionY,
  split,
} from "@/components/sustainability/blocks";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site } from "@/content/site";
import { tradingEfficiencyHub } from "@/content/trading-efficiency";
import { tradingEfficiencyReport as page } from "@/content/trading-efficiency";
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

export default function TradingEfficiencyReportPage() {
  const { hero, study, figures, request } = page;
  const largest = Math.max(...figures.areas.items.map((area) => area.value));
  const email = site.headquarters.email;

  return (
    <>
      <ScrollToTop />
      <PageHero
        eyebrow={hero.eyebrow}
        statement={hero.statement}
        image={hero.image}
        nextId="study"
        imagePosition="50% 50%"
        quality={90}
      />

      <PageTabs label="Trading Efficiency Hub" items={tradingEfficiencyHub.pages} />

      {/* The study, with the key figures beside it */}
      <section
        id="study"
        aria-labelledby="study-title"
        className={`scroll-mt-16 ${sectionY} pt-[clamp(3rem,5.5vw,6.5rem)]`}
      >
        <div className={`container-site items-start ${split.textImage}`}>
          <div className="reveal">
            <SectionIntro id="study-title" eyebrow={study.eyebrow} statement={study.statement} />
            <div className="mt-[clamp(1.75rem,3vw,3.5rem)] space-y-[clamp(1.5rem,2.4vw,2.5rem)]">
              {study.points.map((point) => (
                <div key={point.title}>
                  <SubHeading>{point.title}</SubHeading>
                  <Paragraphs items={[point.body]} className="mt-2" />
                </div>
              ))}
            </div>
            <ArrowLink href={study.link.href} className="mt-[clamp(1.75rem,3vw,3rem)]">
              {study.link.label}
            </ArrowLink>
          </div>

          {/* Key figures: navy panel, as the figures on the Strategy page. */}
          <aside
            aria-labelledby="figures-title"
            className="reveal reveal-delay-1 rounded-media bg-navy p-[clamp(1.5rem,3.2vw,3.75rem)] text-white"
          >
            <Eyebrow as="h2" id="figures-title" tone="light">
              {figures.eyebrow}
            </Eyebrow>

            <dl className="mt-[clamp(1.5rem,2.6vw,3rem)]">
              <div className="flex flex-col-reverse gap-2">
                <dt className="text-body-sm font-light text-white/80">
                  {figures.identified.label}
                </dt>
                <dd className="heading-display text-[clamp(2.5rem,4.2vw,5rem)] leading-none">
                  {figures.identified.value}
                </dd>
              </div>

              <div className="mt-[clamp(1.25rem,2vw,2rem)] grid grid-cols-2 gap-[clamp(0.75rem,1.2vw,1.25rem)]">
                {figures.parts.map((part) => (
                  <div
                    key={part.value}
                    className="flex flex-col-reverse justify-end gap-1 rounded-xl bg-white/[0.06] p-[clamp(1rem,1.6vw,1.5rem)] ring-1 ring-white/15"
                  >
                    <dt className="text-body-sm font-light text-pretty text-white/80">
                      {part.label}
                    </dt>
                    <dd className="heading-display text-[clamp(1.5rem,2.2vw,2.5rem)] leading-none whitespace-nowrap">
                      {part.value}
                    </dd>
                  </div>
                ))}
              </div>
            </dl>

            {/* Largest quantified areas, small, in the same card. */}
            <div className="mt-[clamp(1.5rem,2.6vw,2.75rem)] border-t border-white/15 pt-[clamp(1.25rem,2.2vw,2.25rem)]">
              <p className="text-eyebrow font-medium text-white/70 uppercase">
                {figures.areas.caption}
              </p>
              <dl className="mt-[clamp(0.75rem,1.2vw,1.25rem)] space-y-[clamp(0.75rem,1.2vw,1.125rem)]">
                {figures.areas.items.map((area) => (
                  <div
                    key={area.label}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1.5"
                  >
                    <dt className="text-body-sm font-light text-pretty text-white/85">
                      {area.label}
                    </dt>
                    <dd className="text-body-sm font-semibold whitespace-nowrap">
                      ~{area.value.toFixed(1)}bn
                    </dd>
                    <span
                      aria-hidden
                      className="col-span-2 h-1.5 overflow-hidden rounded-full bg-white/10"
                    >
                      <span
                        className="block h-full rounded-full bg-orange"
                        style={{ width: `${(area.value / largest) * 100}%` }}
                      />
                    </span>
                  </div>
                ))}
              </dl>
              <p className="mt-[clamp(1rem,1.6vw,1.5rem)] text-[0.8125rem] leading-relaxed font-light text-pretty text-white/60">
                {figures.caveat}
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Request your copy: the report and the HubSpot form */}
      <section
        id="request"
        aria-labelledby="request-title"
        className={`scroll-mt-16 bg-panel ${sectionY}`}
      >
        <div className={`container-site items-start ${split.textImage}`}>
          <div className="reveal">
            <SectionIntro id="request-title" eyebrow={request.eyebrow} title={request.title} />
            <Photo
              image={request.image}
              alt={request.imageAlt}
              sizes="(min-width: 768px) 45vw, 100vw"
              className="mt-[clamp(2rem,4vw,5rem)] max-w-[36rem]"
            />
          </div>
          <div className="reveal reveal-delay-1 rounded-media bg-white p-[clamp(1.5rem,3vw,3.5rem)]">
            <HubSpotForm
              {...request.hubspot}
              fallback={
                <p className="text-body font-light text-pretty text-copy">
                  The request form couldn’t load. Email{" "}
                  <a
                    href={`mailto:${email}?subject=${encodeURIComponent("Trading Efficiency Report")}`}
                    className="text-orange-ink underline decoration-orange/40 underline-offset-4 hover:decoration-orange"
                  >
                    {email}
                  </a>{" "}
                  and we’ll send you a copy.
                </p>
              }
            />
          </div>
        </div>
      </section>
    </>
  );
}
