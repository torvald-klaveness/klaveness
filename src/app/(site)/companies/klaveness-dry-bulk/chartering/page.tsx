import type { Metadata } from "next";

import { OperationsMap } from "@/components/companies/OperationsMap";
import { PageHero } from "@/components/layout/PageHero";
import { PageTabs } from "@/components/layout/PageTabs";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { Paragraphs, sectionY, split } from "@/components/sustainability/blocks";
import { CountUp } from "@/components/ui/CountUp";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RichText } from "@/components/ui/RichText";
import { charteringPage as page, dryBulkHub } from "@/content/companies";
import { sharedOpenGraph } from "@/lib/metadata";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/companies/klaveness-dry-bulk/chartering" },
  openGraph: {
    ...sharedOpenGraph,
    title: page.meta.title,
    description: page.meta.description,
    url: "/companies/klaveness-dry-bulk/chartering",
  },
};

export default function KlavenessCharteringPage() {
  const { hero, services } = page;

  return (
    <>
      <ScrollToTop />
      <PageHero
        eyebrow={hero.eyebrow}
        statement={hero.statement}
        image={hero.image}
        nextId="services"
        imagePosition="70% 50%"
      />

      <PageTabs label="Klaveness Dry Bulk" items={dryBulkHub.pages} />

      {/* Our services — Klaveness Chartering, key figures and the live operations map */}
      <section
        id="services"
        aria-labelledby="services-title"
        className={`scroll-mt-40 ${sectionY} pt-[clamp(3rem,5.5vw,6.5rem)] pb-[clamp(3.5rem,6vw,7rem)]`}
      >
        <div className="container-site">
          <Eyebrow as="h2" id="services-title" className="reveal">
            {services.eyebrow}
          </Eyebrow>

          <div className={`mt-[clamp(1.5rem,2.6vw,3rem)] items-start ${split.textImage}`}>
            <div className="reveal">
              <h3 className="heading-display text-section text-copy">{services.title}</h3>
              <Paragraphs
                items={services.paragraphs}
                className="mt-[clamp(1.25rem,2vw,2.25rem)] space-y-[1.15em]"
              />
            </div>

            <dl className="reveal reveal-delay-1 grid grid-cols-3 gap-4 border-t border-grey-50/70 md:grid-cols-1 md:gap-0">
              {services.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col-reverse gap-1 pt-6 md:flex-row-reverse md:items-baseline md:justify-between md:border-b md:border-grey-50/70 md:py-[clamp(1.25rem,2vw,2.25rem)]"
                >
                  <dt className="text-body-sm font-light text-copy md:text-right">{stat.label}</dt>
                  <dd className="heading-display text-[clamp(2.25rem,4.4vw,5.25rem)] leading-none text-copy">
                    <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="reveal mt-[clamp(3rem,5vw,6rem)]">
            <OperationsMap
              caption={
                <p className="text-body font-light text-pretty text-copy md:text-white">
                  <RichText line={services.teams} />
                </p>
              }
            />
          </div>
        </div>
      </section>
    </>
  );
}
