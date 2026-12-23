import type { Metadata } from "next";
import Image from "next/image";

import { PageHero } from "@/components/layout/PageHero";
import { PageTabs } from "@/components/layout/PageTabs";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { SectionIntro, sectionY } from "@/components/sustainability/blocks";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { customerStoriesPage as page } from "@/content/trading-efficiency-stories";
import { tradingEfficiencyHub } from "@/content/trading-efficiency";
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

/** Stories from across the Group, laid out like Meet our people: photo and story, alternating sides. */
export default function CustomerStoriesPage() {
  const { hero, intro, stories } = page;

  return (
    <>
      <ScrollToTop />
      <PageHero
        eyebrow={hero.eyebrow}
        statement={hero.statement}
        image={hero.image}
        nextId="stories"
        imagePosition="50% 30%"
        quality={90}
      />

      <PageTabs label="Trading Efficiency Hub" items={tradingEfficiencyHub.pages} />

      <section
        id="stories"
        aria-labelledby="stories-title"
        className={`scroll-mt-40 ${sectionY} pt-[clamp(3rem,5.5vw,6.5rem)] pb-[clamp(3.5rem,6vw,7rem)]`}
      >
        <div className="container-site">
          <SectionIntro
            id="stories-title"
            eyebrow={intro.eyebrow}
            statement={intro.statement}
            className="reveal max-w-[52rem]"
          />

          <ol className="mt-[clamp(4rem,7vw,8rem)] space-y-[clamp(4rem,7vw,8rem)]">
            {stories.map((story, index) => {
              const flip = index % 2 === 1;
              return (
                <li key={story.slug} id={story.slug} className="scroll-mt-24">
                  <article
                    aria-labelledby={`${story.slug}-title`}
                    className="grid items-center gap-[clamp(1.75rem,4vw,5rem)] md:grid-cols-2"
                  >
                    <div
                      className={`reveal-image relative aspect-[3/2] overflow-hidden rounded-media bg-mist ${
                        flip ? "md:order-2" : ""
                      }`}
                    >
                      <Image
                        src={story.image}
                        alt={story.imageAlt}
                        fill
                        placeholder="blur"
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>

                    <div className="reveal">
                      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-eyebrow font-medium uppercase">
                        <span className="text-orange-ink">{story.company}</span>
                        <span
                          aria-hidden
                          className="h-px w-[clamp(1.25rem,1.6vw,1.75rem)] bg-orange"
                        />
                        <time dateTime={story.date} className="text-ink-muted">
                          {formatNewsDate(story.date)}
                        </time>
                      </p>
                      <h2
                        id={`${story.slug}-title`}
                        className="heading-display mt-[clamp(1rem,1.6vw,1.75rem)] text-title text-pretty text-copy"
                      >
                        {story.title}
                      </h2>
                      <p className="mt-[clamp(1rem,1.6vw,1.5rem)] text-body font-light text-pretty text-copy">
                        {story.summary}
                      </p>

                      <figure className="mt-[clamp(1.5rem,2.4vw,2.5rem)] border-l-2 border-orange pl-[clamp(1rem,1.6vw,1.5rem)]">
                        <blockquote className="font-serif text-quote font-light text-pretty text-copy">
                          <p>
                            {story.highlight.by
                              ? `“${story.highlight.text}”`
                              : story.highlight.text}
                          </p>
                        </blockquote>
                        {story.highlight.by ? (
                          <figcaption className="mt-2 text-body-sm font-light text-ink-muted">
                            {story.highlight.by}
                          </figcaption>
                        ) : null}
                      </figure>

                      <ArrowLink
                        href={story.link.href}
                        external={story.link.external}
                        srContext={`: ${story.title}`}
                        className="mt-[clamp(1.5rem,2.4vw,2.5rem)]"
                      >
                        {story.link.label}
                      </ArrowLink>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </>
  );
}
