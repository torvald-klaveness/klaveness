import type { Metadata } from "next";

import { PageHero } from "@/components/layout/PageHero";
import { sectionY } from "@/components/sustainability/blocks";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { partnersPage as page } from "@/content/sustainability";
import { sharedOpenGraph } from "@/lib/metadata";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/sustainability/partners" },
  openGraph: {
    ...sharedOpenGraph,
    title: page.meta.title,
    description: page.meta.description,
    url: "/sustainability/partners",
  },
};

export default function PartnersPage() {
  const { hero, intro, groups } = page;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        statement={hero.statement}
        image={hero.image}
        nextId="partners"
        imagePosition="50% 50%"
      />

      <section
        id="partners"
        aria-labelledby="partners-title"
        className={`scroll-mt-16 ${sectionY} pt-[clamp(3rem,5.5vw,6.5rem)] pb-[clamp(3.5rem,6vw,7rem)]`}
      >
        <div className="container-site">
          <div className="reveal">
            <Eyebrow as="h2" id="partners-title">
              {intro.eyebrow}
            </Eyebrow>
          </div>

          <div className="mt-[clamp(2.5rem,4.5vw,5.5rem)] space-y-[clamp(3rem,5.5vw,6.5rem)]">
            {groups.map((group) => (
              <div
                key={group.title}
                className="grid gap-[clamp(1.5rem,3vw,3.5rem)] md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-[5.3%]"
              >
                <div className="reveal md:sticky md:top-28 md:self-start">
                  <h3 className="heading-display text-section text-copy">{group.title}</h3>
                  {"lead" in group ? (
                    <p className="mt-[clamp(1rem,1.6vw,1.75rem)] text-body font-light text-pretty text-copy">
                      {group.lead}
                    </p>
                  ) : null}
                </div>

                <ul aria-label={group.title} className="reveal reveal-delay-1 space-y-3">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <details
                        name={group.title}
                        className="disclosure group rounded-xl bg-panel ring-1 ring-transparent transition-[background-color,box-shadow] duration-300 open:bg-white open:shadow-[0_12px_40px_-24px_rgb(0_20_70/0.35)] open:ring-grey-50/70 hover:bg-mist open:hover:bg-white"
                      >
                        <summary className="flex cursor-pointer list-none items-center gap-[clamp(1rem,1.6vw,1.75rem)] rounded-xl px-[clamp(1.25rem,2vw,2.25rem)] py-[clamp(1rem,1.5vw,1.6rem)] [&::-webkit-details-marker]:hidden">
                          <h4 className="heading-display flex-1 text-[clamp(1.125rem,1.5vw,1.75rem)] text-copy">
                            {item.name}
                          </h4>
                          <span aria-hidden className="relative size-4 shrink-0 text-orange">
                            <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-current" />
                            <span className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-current transition-transform duration-300 group-open:scale-y-0" />
                          </span>
                        </summary>
                        <div className="px-[clamp(1.25rem,2vw,2.25rem)] pt-[clamp(0.25rem,0.6vw,0.75rem)] pb-[clamp(1.5rem,2.4vw,2.75rem)]">
                          <p className="text-body font-light text-pretty text-copy">{item.text}</p>
                          <ArrowLink
                            href={item.href}
                            external
                            className="mt-[clamp(1rem,1.6vw,1.75rem)]"
                            srContext={item.name}
                          >
                            Learn more
                          </ArrowLink>
                        </div>
                      </details>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
