import type { Metadata } from "next";
import Image from "next/image";

import { PageHero } from "@/components/layout/PageHero";
import { PageTabs } from "@/components/layout/PageTabs";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import {
  Paragraphs,
  Photo,
  SectionIntro,
  sectionY,
  split,
} from "@/components/sustainability/blocks";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { dryBulkHub, dryBulkPage as page } from "@/content/companies";
import { sharedOpenGraph } from "@/lib/metadata";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/companies/klaveness-dry-bulk" },
  openGraph: {
    ...sharedOpenGraph,
    title: page.meta.title,
    description: page.meta.description,
    url: "/companies/klaveness-dry-bulk",
  },
};

export default function KlavenessDryBulkPage() {
  const { hero, intro, innovation, management } = page;

  return (
    <>
      <ScrollToTop />
      <PageHero
        eyebrow={hero.eyebrow}
        statement={hero.statement}
        image={hero.image}
        nextId="intro"
        imagePosition="35% 50%"
      />

      <PageTabs label="Klaveness Dry Bulk" items={dryBulkHub.pages} />

      {/* Much more than your traditional operator */}
      <section
        id="intro"
        aria-labelledby="intro-title"
        className={`scroll-mt-16 ${sectionY} pt-[clamp(3rem,5.5vw,6.5rem)]`}
      >
        <div className="container-site">
          <div className={`items-center ${split.textImage}`}>
            <div className="reveal">
              <SectionIntro id="intro-title" eyebrow={intro.eyebrow} title={intro.title} />
              <Paragraphs
                items={intro.paragraphs}
                className="mt-[clamp(1.25rem,2vw,2.25rem)] space-y-[1.15em]"
              />
            </div>
            <Photo
              image={intro.image}
              alt={intro.imageAlt}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>

          {/* Our approach is different — three numbered columns */}
          <div className="mt-[clamp(3.5rem,6vw,7rem)]">
            <Eyebrow as="h3" className="reveal">
              {intro.approach.heading}
            </Eyebrow>
            <ol className="mt-[clamp(1.25rem,2vw,2.25rem)] grid gap-x-[clamp(2rem,4vw,5rem)] gap-y-8 md:grid-cols-3">
              {intro.approach.points.map((point, index) => (
                <li
                  key={point}
                  className={`reveal ${index ? `reveal-delay-${index}` : ""} border-t border-copy pt-[clamp(1rem,1.6vw,1.75rem)]`}
                >
                  <span className="text-eyebrow font-medium text-orange-ink">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-[clamp(0.75rem,1.2vw,1.25rem)] text-body font-light text-pretty text-copy">
                    {point}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <p className="reveal mt-[clamp(3.5rem,6vw,7rem)] max-w-[min(100%,60rem)] font-serif text-quote font-light text-pretty text-copy">
            {intro.closing}
          </p>
        </div>
      </section>

      {/* Innovation is in our DNA */}
      <section aria-labelledby="innovation-title" className={sectionY}>
        <div className={`container-site items-center ${split.textImage}`}>
          <div className="reveal">
            <SectionIntro
              id="innovation-title"
              eyebrow={innovation.eyebrow}
              title={innovation.title}
            />
            <Paragraphs
              items={innovation.paragraphs}
              className="mt-[clamp(1.25rem,2vw,2.25rem)] space-y-[1.15em]"
            />
            <ArrowLink
              href={innovation.link.href}
              external
              className="mt-[clamp(1.5rem,2.6vw,3rem)]"
            >
              {innovation.link.label}
            </ArrowLink>
          </div>
          <Photo
            image={innovation.image}
            alt={innovation.imageAlt}
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </section>

      {/* Management */}
      <section
        aria-labelledby="management-title"
        className={`${sectionY} pb-[clamp(3.5rem,6vw,7rem)]`}
      >
        <div className="container-site">
          <h2 id="management-title" className="reveal heading-display text-section text-copy">
            {management.title}
          </h2>
          <ul
            // Each card spans four shared rows (photo, name, role, office) so they line up across a row.
            className="mt-[clamp(1.75rem,3vw,3.5rem)] grid grid-cols-2 gap-x-[clamp(1rem,2vw,2.5rem)] gap-y-[clamp(2rem,3.4vw,4rem)] md:grid-cols-4"
          >
            {management.people.map((person, index) => (
              <li
                key={person.name}
                className={`reveal row-span-4 grid grid-rows-subgrid gap-y-0 ${index ? `reveal-delay-${Math.min(index, 2)}` : ""}`}
              >
                <span className="relative block aspect-[4/5] overflow-hidden rounded-media bg-mist">
                  <Image
                    src={person.image}
                    alt={person.imageAlt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 768px) 22vw, 46vw"
                    style={{ objectPosition: person.focus }}
                    className="object-cover"
                  />
                </span>
                <span className="heading-display mt-[clamp(0.875rem,1.3vw,1.5rem)] block text-[clamp(1.125rem,1.55vw,1.75rem)] text-copy">
                  {person.name}
                </span>
                <span className="mt-1 block text-body-sm font-light text-pretty text-copy">
                  {person.role}
                </span>
                <span className="mt-2 block text-eyebrow font-medium text-orange-ink uppercase">
                  {person.office}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
