import type { Metadata } from "next";
import Image from "next/image";

import { ValuesExplorer } from "@/components/about/ValuesExplorer";
import { CareersNav } from "@/components/careers/CareersNav";
import { benefitIcons } from "@/components/icons/benefits";
import { PageHero } from "@/components/layout/PageHero";
import { Paragraphs, Photo, SectionIntro, split } from "@/components/sustainability/blocks";
import { CountUp } from "@/components/ui/CountUp";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LinkedText } from "@/components/ui/LinkedText";
import { RichText } from "@/components/ui/RichText";
import { aboutPage } from "@/content/about";
import { careersPages, workingWithUs as page } from "@/content/careers";
import { sharedOpenGraph } from "@/lib/metadata";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: careersPages.workingWithUs.href },
  openGraph: {
    ...sharedOpenGraph,
    title: page.meta.title,
    description: page.meta.description,
    url: careersPages.workingWithUs.href,
  },
};

/*
 * Working with us: the former Working with us and Life at Klaveness pages in one
 * (December 2026). A long page, so sections get about 1.4x the site's usual
 * vertical spacing, and photos alternate sides for a calm rhythm.
 */
const roomyY = "py-[clamp(3.75rem,6.25vw,7.75rem)]";
/** Gap between a section's text and the block under it. */
const textGap = "mt-[clamp(1.25rem,2vw,2.25rem)]";

export default function WorkingWithUsPage() {
  const { hero, impact, vision, development, benefits, equalOpportunities: eo, facts } = page;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        statement={hero.statement}
        image={hero.image}
        nextId="culture"
        imagePosition="50% 35%"
      />

      {/* 1 Our culture: text left, photo right */}
      <section id="culture" aria-labelledby="impact-title" className={`scroll-mt-16 ${roomyY}`}>
        <div className={`container-site items-center ${split.textImage}`}>
          <div className="reveal">
            <SectionIntro id="impact-title" eyebrow={impact.eyebrow} statement={impact.lead} />
            <div
              className={`${textGap} space-y-[1.15em] text-body font-light text-pretty text-copy`}
            >
              {impact.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>
                  <LinkedText text={paragraph} links={impact.links} />
                </p>
              ))}
            </div>
          </div>
          <Photo
            image={impact.image}
            alt={impact.imageAlt}
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </section>

      {/* 2 Our vision: photo left, text right (anchor kept from the old page) */}
      <section
        id="vision-and-values"
        aria-labelledby="vision-eyebrow"
        className={`scroll-mt-16 ${roomyY}`}
      >
        <div className={`container-site items-center ${split.imageText}`}>
          <Photo
            image={vision.image}
            alt={vision.imageAlt}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="order-2 md:order-none"
          />
          <div className="reveal">
            <SectionIntro
              id="vision-eyebrow"
              eyebrow={vision.eyebrow}
              statement={
                <RichText line={vision.statement} strongClassName="font-normal text-orange-ink" />
              }
            />
            <Paragraphs items={[vision.body]} className="mt-[clamp(1.25rem,2vw,2.25rem)]" />
          </div>
        </div>
      </section>

      {/* 3 Our values: the one interactive block, on a full-width light band */}
      <section id="values" className={`scroll-mt-16 bg-panel ${roomyY}`}>
        <div className="container-site">
          <ValuesExplorer
            eyebrow={vision.valuesEyebrow}
            title={vision.valuesTitle}
            items={aboutPage.values.items}
          />
        </div>
      </section>

      {/* 4 Growing with us: text left, photo right */}
      <section
        id="development"
        aria-labelledby="development-title"
        className={`scroll-mt-16 ${roomyY}`}
      >
        <div className={`container-site items-center ${split.textImage}`}>
          <div className="reveal">
            <SectionIntro
              id="development-title"
              eyebrow={development.eyebrow}
              title={development.title}
            />
            <Paragraphs
              items={[...development.paragraphs, development.academy]}
              className={`${textGap} space-y-[1.15em]`}
            />
          </div>
          <Photo
            image={development.image}
            alt={development.imageAlt}
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </section>

      {/* 5 Employee benefits: statement on its own, then photo left and the list right */}
      <section id="benefits" aria-labelledby="benefits-title" className={`scroll-mt-16 ${roomyY}`}>
        <div className="container-site">
          <SectionIntro
            id="benefits-title"
            eyebrow={benefits.eyebrow}
            statement={benefits.intro}
            className="reveal max-w-[52rem]"
          />

          <div className={`mt-[clamp(2.5rem,4.4vw,5rem)] items-center ${split.imageText}`}>
            <Photo
              image={benefits.image}
              alt={benefits.imageAlt}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="order-2 md:order-none"
            />
            <div className="reveal">
              <p className="text-body font-light text-copy">{benefits.listIntro}</p>
              {/* Rows in the style of the values list: icon, text, thin rules;
                  hovering a row darkens the text and draws an orange rule. */}
              <ul className="mt-[clamp(1rem,1.6vw,1.75rem)] border-t border-grey-50/70">
                {benefits.items.map((item) => {
                  const Icon = benefitIcons[item.icon];
                  return (
                    <li
                      key={item.text}
                      className="group relative flex items-center gap-[clamp(1rem,1.6vw,1.75rem)] border-b border-grey-50/70 py-[clamp(0.875rem,1.3vw,1.375rem)]"
                    >
                      <Icon className="size-[clamp(1.75rem,2vw,2.25rem)] shrink-0 text-navy" />
                      <span className="text-[clamp(1.0625rem,1.3vw,1.375rem)] leading-snug font-light text-pretty text-ink-muted transition-colors duration-300 group-hover:text-copy">
                        {item.text}
                      </span>
                      <span
                        aria-hidden
                        className="absolute bottom-[-1px] left-0 h-px w-0 bg-orange transition-[width] duration-500 ease-out-expo group-hover:w-full"
                      />
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Equal opportunities: text left, portrait right (anchor kept for old links) */}
      <section
        id="equal-opportunities"
        aria-labelledby="equal-opportunities-title"
        className={`scroll-mt-16 ${roomyY}`}
      >
        <div className="container-site grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_38%] md:gap-[8%]">
          <div className="reveal md:max-w-[38rem]">
            <SectionIntro id="equal-opportunities-title" eyebrow={eo.eyebrow} title={eo.title} />
            <Paragraphs items={eo.paragraphs} className={`${textGap} space-y-[1.15em]`} />
          </div>
          <Photo
            image={eo.image}
            alt={eo.imageAlt}
            sizes="(min-width: 768px) 38vw, 100vw"
            className="mx-auto w-full max-w-[26rem] md:max-w-none"
          />
        </div>
      </section>

      {/* Key facts and figures */}
      <section aria-labelledby="facts-title" id="facts" className={`scroll-mt-16 ${roomyY}`}>
        <div className="container-site">
          <div className="reveal rounded-media bg-navy px-[clamp(1.5rem,4.5vw,5.5rem)] py-[clamp(2.5rem,5vw,6rem)] text-white">
            <Eyebrow as="h2" id="facts-title" tone="light">
              {facts.title}
            </Eyebrow>

            {/* Figures share their rows, so the numbers line up across the row. */}
            <ul className="mt-[clamp(2rem,3.6vw,4rem)] grid gap-x-[clamp(1.5rem,3vw,3.5rem)] border-t border-white/20 sm:grid-cols-3">
              {facts.figures.map((figure) => (
                <li
                  key={figure.after}
                  className="row-span-3 grid grid-rows-subgrid gap-y-0 border-b border-white/15 py-[clamp(1.5rem,2.6vw,3rem)] sm:border-b-0"
                >
                  <span className="sr-only">
                    {figure.before} {figure.value}
                    {figure.suffix} {figure.after}
                  </span>
                  <span aria-hidden className="text-body-sm font-light text-white/70">
                    {figure.before || " "}
                  </span>
                  <span
                    aria-hidden
                    className="heading-display text-[clamp(3.25rem,6.2vw,7.5rem)] leading-none"
                  >
                    <CountUp value={figure.value} suffix={figure.suffix} />
                  </span>
                  <span
                    aria-hidden
                    className="mt-[clamp(0.5rem,0.9vw,1rem)] text-body-sm font-light text-white/85"
                  >
                    {figure.after}
                  </span>
                </li>
              ))}
            </ul>

            <div className="grid gap-[clamp(1rem,1.6vw,2rem)] border-t border-white/20 pt-[clamp(1.5rem,2.6vw,3rem)] md:grid-cols-2">
              <div className="flex flex-col items-start gap-[clamp(1rem,2vw,2rem)] rounded-xl bg-white/[0.06] p-[clamp(1.25rem,2vw,2rem)] ring-1 ring-white/15 sm:flex-row sm:items-center">
                <span className="shrink-0 rounded-lg bg-white px-3 py-2">
                  <Image
                    src={facts.pledge.logo}
                    alt={facts.pledge.logoAlt}
                    sizes="140px"
                    className="h-auto w-[clamp(6rem,8vw,8.75rem)]"
                  />
                </span>
                <p className="text-body-sm font-light text-pretty text-white/85">
                  {facts.pledge.text}
                </p>
              </div>
              <div className="rounded-xl bg-white/[0.06] p-[clamp(1.25rem,2vw,2rem)] ring-1 ring-white/15">
                <p className="text-body-sm font-light text-white/70">{facts.offices.text}</p>
                {/* Three even columns, so the bullets line up whatever the city's length. */}
                <ul className="mt-[clamp(0.5rem,0.9vw,0.875rem)] grid grid-cols-3 gap-x-[clamp(0.75rem,1.4vw,1.5rem)] gap-y-[clamp(0.25rem,0.5vw,0.5rem)]">
                  {facts.offices.cities.map((city) => (
                    <li
                      key={city}
                      className="heading-display flex items-center gap-2 text-[clamp(1.125rem,1.5vw,1.625rem)]"
                    >
                      <span aria-hidden className="size-1.5 rounded-full bg-orange" />
                      {city}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CareersNav current={careersPages.workingWithUs.href} />
    </>
  );
}
