import type { Metadata } from "next";

import { ValuesExplorer } from "@/components/about/ValuesExplorer";
import { CareersNav } from "@/components/careers/CareersNav";
import { benefitIcons } from "@/components/icons/benefits";
import { PageHero } from "@/components/layout/PageHero";
import {
  Paragraphs,
  Photo,
  SectionIntro,
  sectionY,
  split,
} from "@/components/sustainability/blocks";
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

export default function WorkingWithUsPage() {
  const { hero, vision, development, benefits } = page;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        statement={hero.statement}
        image={hero.image}
        nextId="vision-and-values"
        imagePosition="50% 35%"
      />

      {/* Our vision and values */}
      <section
        id="vision-and-values"
        aria-labelledby="vision-eyebrow"
        className={`scroll-mt-16 ${sectionY} pt-[clamp(3rem,5.5vw,6.5rem)]`}
      >
        <div className="container-site">
          <div className={`items-center ${split.textImage}`}>
            <div className="reveal">
              <SectionIntro
                id="vision-eyebrow"
                eyebrow={vision.eyebrow}
                statement={
                  <RichText line={vision.statement} strongClassName="font-normal text-orange-ink" />
                }
              />
            </div>
            <Photo
              image={vision.image}
              alt={vision.imageAlt}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>

          <div className="mt-[clamp(4rem,7vw,8rem)]">
            <ValuesExplorer
              eyebrow={vision.valuesEyebrow}
              title={vision.valuesTitle}
              items={aboutPage.values.items}
            />
          </div>
        </div>
      </section>

      {/* Personal and professional development */}
      <section aria-labelledby="development-title" className={sectionY}>
        <div className={`container-site items-center ${split.imageText}`}>
          <Photo
            image={development.image}
            alt={development.imageAlt}
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <div className="reveal">
            <SectionIntro
              id="development-title"
              eyebrow={development.eyebrow}
              title={development.title}
            />
            <Paragraphs
              items={development.paragraphs}
              className="mt-[clamp(1.25rem,2vw,2.25rem)] space-y-[1.15em]"
            />
            <aside className="mt-[clamp(1.75rem,2.8vw,3rem)] rounded-xl border-l-2 border-orange bg-panel p-[clamp(1.25rem,2vw,2rem)]">
              <p className="heading-display text-[clamp(1.25rem,1.6vw,1.875rem)] text-copy">
                {development.academy.name}
              </p>
              <p className="mt-2 text-body-sm font-light text-pretty text-copy">
                {development.academy.text}
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* Employee benefits */}
      <section
        aria-labelledby="benefits-title"
        className={`${sectionY} pb-[clamp(3.5rem,6vw,7rem)]`}
      >
        <div className="container-site">
          <div className="reveal max-w-[52rem]">
            <SectionIntro
              id="benefits-title"
              eyebrow={benefits.eyebrow}
              statement={benefits.intro}
            />
          </div>

          <div className={`mt-[clamp(2.5rem,4vw,5rem)] items-center ${split.textImage}`}>
            <div className="reveal">
              <p className="text-body font-light text-copy">{benefits.listIntro}</p>
              <ul className="mt-[clamp(1rem,1.6vw,1.75rem)] grid gap-px overflow-hidden rounded-xl bg-grey-50/60 sm:grid-cols-2">
                {benefits.items.map((item) => {
                  const Icon = benefitIcons[item.icon];
                  return (
                    <li
                      key={item.text}
                      className="flex flex-col gap-[clamp(0.75rem,1.2vw,1.25rem)] bg-panel p-[clamp(1.25rem,2vw,2rem)]"
                    >
                      <Icon className="size-[clamp(2.25rem,2.6vw,3rem)] text-navy" />
                      <span className="text-body-sm font-light text-pretty text-copy">
                        {item.text}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <Photo
              image={benefits.image}
              alt={benefits.imageAlt}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      <CareersNav current={careersPages.workingWithUs.href} />
    </>
  );
}
