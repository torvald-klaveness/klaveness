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
          <div className="reveal reveal-delay-1 mt-[clamp(1.5rem,2.6vw,3rem)] max-w-[48rem]">
            {/* First paragraph in the serif used for headings and statements. */}
            <p className="font-serif text-quote font-light text-pretty text-copy">
              {intro.paragraphs[0]}
            </p>
            <Paragraphs
              items={intro.paragraphs.slice(1)}
              className="mt-[1.15em] space-y-[1.15em]"
            />
          </div>

          <CompanyCards />
        </div>
      </section>
    </>
  );
}
