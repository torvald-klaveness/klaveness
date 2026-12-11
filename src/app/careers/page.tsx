import type { Metadata } from "next";

import { CareersNav } from "@/components/careers/CareersNav";
import { OfficeClocks } from "@/components/careers/OfficeClocks";
import { PageHero } from "@/components/layout/PageHero";
import {
  Paragraphs,
  Photo,
  SectionIntro,
  sectionY,
  split,
} from "@/components/sustainability/blocks";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { careersHome as page, careersPages } from "@/content/careers";
import { sharedOpenGraph } from "@/lib/metadata";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: careersPages.home.href },
  openGraph: {
    ...sharedOpenGraph,
    title: page.meta.title,
    description: page.meta.description,
    url: careersPages.home.href,
  },
};

export default function CareersPage() {
  const { hero, intro, joining, students } = page;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        statement={hero.statement}
        image={hero.image}
        nextId="intro"
        imagePosition="20% 15%"
        quality={90}
      />

      {/* Intro */}
      <section
        id="intro"
        aria-labelledby="intro-title"
        className={`scroll-mt-16 ${sectionY} pt-[clamp(3rem,5.5vw,6.5rem)]`}
      >
        <div className="container-site">
          <div className="reveal max-w-[60rem]">
            <SectionIntro id="intro-title" eyebrow={page.introEyebrow} statement={intro[0]} />
            <Paragraphs
              items={intro.slice(1)}
              className="mt-[clamp(1.25rem,2vw,2.25rem)] max-w-[46rem] space-y-[1.15em]"
            />
          </div>
        </div>
      </section>

      {/* Joining our team, with the five offices' local time */}
      <section aria-labelledby="joining-title" className={sectionY}>
        <div className="container-site">
          <div className={`items-center ${split.textImage}`}>
            <div className="reveal">
              <SectionIntro id="joining-title" eyebrow={joining.eyebrow} title={joining.title} />
              <Paragraphs
                items={joining.paragraphs}
                className="mt-[clamp(1.25rem,2vw,2.25rem)] space-y-[1.15em]"
              />
              <ArrowLink
                href={careersPages.vacancies.href}
                className="mt-[clamp(1.5rem,2.6vw,3rem)] max-w-[32rem]"
              >
                {joining.cta}
              </ArrowLink>
            </div>
            <Photo
              image={joining.image}
              alt={joining.imageAlt}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>

          <div className="reveal mt-[clamp(3rem,5vw,6rem)]">
            <Eyebrow>Our five locations, right now</Eyebrow>
            <div className="mt-[clamp(1rem,1.6vw,1.75rem)]">
              <OfficeClocks />
            </div>
          </div>
        </div>
      </section>

      {/* Students and internships */}
      <section
        id="students-and-internships"
        aria-labelledby="students-title"
        className={`scroll-mt-16 ${sectionY} pb-[clamp(3.5rem,6vw,7rem)]`}
      >
        <div className={`container-site items-center ${split.imageText}`}>
          <Photo
            image={students.image}
            alt={students.imageAlt}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="mx-auto w-full max-w-[34rem] md:mx-0"
          />
          <div className="reveal">
            <SectionIntro id="students-title" eyebrow={students.eyebrow} title={students.title} />
            <Paragraphs
              items={students.paragraphs}
              className="mt-[clamp(1.25rem,2vw,2.25rem)] space-y-[1.15em]"
            />
            <ArrowLink href={careersPages.people.href} className="mt-[clamp(1.5rem,2.6vw,3rem)]">
              {careersPages.people.label}
            </ArrowLink>
          </div>
        </div>
      </section>

      <CareersNav current={careersPages.home.href} />
    </>
  );
}
