import type { Metadata } from "next";

import { CompanyCards } from "@/components/home/Businesses";
import { PageHero } from "@/components/layout/PageHero";
import { Paragraphs, sectionY } from "@/components/sustainability/blocks";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { companiesOverviewPage as page } from "@/content/companies-overview";
import { sharedOpenGraph } from "@/lib/metadata";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/companies" },
  openGraph: {
    ...sharedOpenGraph,
    title: page.meta.title,
    description: page.meta.description,
    url: "/companies",
  },
};

export default function CompaniesPage() {
  const { hero, intro } = page;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        statement={hero.statement}
        image={hero.image}
        nextId="companies"
      />

      <section
        id="companies"
        aria-labelledby="companies-title"
        className={`scroll-mt-16 ${sectionY}`}
      >
        <div className="container-site">
          <Eyebrow as="h2" id="companies-title" className="reveal">
            {intro.eyebrow}
          </Eyebrow>
          <div className="mt-[clamp(1.5rem,2.6vw,3rem)] grid gap-[clamp(1.25rem,2.4vw,3rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-[5.3%]">
            <p className="reveal font-serif text-quote font-light text-pretty text-copy">
              {intro.statement}
            </p>
            <Paragraphs
              items={intro.paragraphs}
              className="reveal reveal-delay-1 space-y-[1.15em]"
            />
          </div>

          <CompanyCards />
        </div>
      </section>
    </>
  );
}
