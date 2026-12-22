import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageHero } from "@/components/layout/PageHero";
import { Paragraphs, Photo, sectionY, split } from "@/components/sustainability/blocks";
import { financePage as page } from "@/content/companies";
import { bioHref, people } from "@/content/leadership";
import { sharedOpenGraph } from "@/lib/metadata";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/about/klaveness-finans" },
  openGraph: {
    ...sharedOpenGraph,
    title: page.meta.title,
    description: page.meta.description,
    url: "/about/klaveness-finans",
  },
};

/** Line icons for the three investment areas: portfolio, target, building. */
function AreaIcon({ index }: { index: number }) {
  const common = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (index === 0)
    return (
      <svg {...common}>
        <path d="M12 3v9h9" />
        <path d="M20.5 15A9 9 0 1 1 9 3.5" />
      </svg>
    );
  if (index === 1)
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4.5" />
        <path d="M12 12 20 4M17 4h3v3" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M4 21V8l8-5 8 5v13" />
      <path d="M9 21v-6h6v6M9 10h.01M15 10h.01" />
    </svg>
  );
}

export default function KlavenessFinansPage() {
  const { hero, intro, investments, team } = page;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        statement={hero.statement}
        image={hero.image}
        nextId="finance"
        imagePosition="60% 50%"
        quality={90}
      />

      <section
        id="finance"
        aria-label="Klaveness Finans"
        className={`scroll-mt-16 ${sectionY} pt-[clamp(3rem,5.5vw,6.5rem)]`}
      >
        <div className={`container-site items-center ${split.textImage}`}>
          <div className="reveal">
            <h2 className="font-serif text-quote font-light text-pretty text-copy">
              {intro.statement}
            </h2>
            <Paragraphs
              items={intro.paragraphs}
              className="mt-[clamp(1.25rem,2vw,2.25rem)] space-y-[1.15em]"
            />
          </div>
          <Photo image={intro.image} alt={intro.imageAlt} sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
      </section>

      {/* Our investments: navy band, intro + photo, then three numbered cards */}
      <section
        aria-labelledby="investments-title"
        className="my-[clamp(2rem,4vw,5rem)] bg-navy py-[clamp(3.5rem,6vw,7.5rem)] text-white"
      >
        <div className="container-site">
          <div className={`items-center ${split.imageText}`}>
            <Photo
              image={investments.image}
              alt={investments.imageAlt}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <div className="reveal">
              <h2
                id="investments-title"
                className="heading-display text-section text-balance text-white"
              >
                {investments.title}
              </h2>
              <Paragraphs
                items={investments.paragraphs}
                className="mt-[clamp(1.25rem,2vw,2.25rem)] space-y-[1.15em] !text-white/85"
              />
            </div>
          </div>

          <ul className="mt-[clamp(2.5rem,5vw,6rem)] grid gap-[clamp(1rem,1.8vw,2rem)] md:grid-cols-3">
            {investments.areas.map((area, index) => (
              <li
                key={area.title}
                className={`reveal ${index === 1 ? "reveal-delay-1" : index === 2 ? "reveal-delay-2" : ""} group relative flex flex-col overflow-hidden rounded-media border border-white/10 bg-white/[0.05] p-[clamp(1.5rem,2.4vw,2.75rem)] transition duration-300 hover:-translate-y-1 hover:border-orange/60 hover:bg-white/[0.09]`}
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-[0.25] bg-orange transition-transform duration-500 group-hover:scale-x-100"
                />
                <div className="flex items-start justify-between">
                  <span className="grid size-[clamp(3rem,4vw,4.5rem)] place-items-center rounded-full bg-orange/15 text-orange">
                    <AreaIcon index={index} />
                  </span>
                  <span
                    aria-hidden
                    className="font-serif text-[clamp(2.5rem,4vw,4.5rem)] leading-none font-light text-white/20"
                  >
                    0{index + 1}
                  </span>
                </div>
                <h3 className="heading-display mt-[clamp(1.25rem,2vw,2.25rem)] text-[clamp(1.375rem,1.9vw,2.125rem)] text-white xl:min-h-[2.4em]">
                  {area.title}
                </h3>
                <Paragraphs
                  items={area.paragraphs}
                  className="mt-[clamp(0.75rem,1.2vw,1.25rem)] space-y-[1.15em] !text-body-sm !text-white/80"
                />
                {"holdings" in area ? (
                  <div className="mt-auto pt-[clamp(1.5rem,2.4vw,2.75rem)]">
                    <div className="border-t border-white/15 pt-[clamp(1rem,1.6vw,1.75rem)]">
                      <p className="text-eyebrow font-bold tracking-[0.1em] text-orange uppercase">
                        {area.holdings.label}
                      </p>
                      <ul className="mt-4 flex flex-nowrap items-center gap-[clamp(1rem,1.6vw,1.75rem)]">
                        {area.holdings.items.map((holding) => (
                          <li key={holding.name}>
                            <a
                              href={holding.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${holding.name} (opens in a new tab)`}
                              className="block opacity-90 outline-offset-4 transition-opacity duration-300 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-orange"
                            >
                              <Image
                                src={holding.logo}
                                alt=""
                                sizes="200px"
                                className="h-auto w-[clamp(4.25rem,6.2vw,7rem)]"
                              />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Meet our team */}
      <section aria-labelledby="team-title" className={`${sectionY} pb-[clamp(3.5rem,6vw,7rem)]`}>
        <div className="container-site">
          <div className="reveal grid gap-[clamp(2rem,4vw,5rem)] rounded-media bg-panel px-[clamp(1.5rem,4.5vw,5.5rem)] py-[clamp(2rem,4.4vw,5.25rem)] 2xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] 2xl:items-center">
            <div>
              <h2 id="team-title" className="heading-display text-section text-balance text-copy">
                {team.title}
              </h2>
              <Paragraphs items={[team.body]} className="mt-[clamp(1rem,1.6vw,1.75rem)]" />
            </div>

            {/* Two columns only when there is more than one person, so a single card keeps its width. */}
            <ul
              className={`grid gap-[clamp(1.5rem,2.6vw,3rem)] ${team.people.length > 1 ? "sm:grid-cols-2" : ""}`}
            >
              {team.people.map(({ slug, email }) => {
                const person = people[slug];
                return (
                  <li key={slug} className="flex gap-[clamp(1rem,1.6vw,1.75rem)]">
                    <div className="relative aspect-[4/5] w-[clamp(9rem,15vw,17rem)] shrink-0 overflow-hidden rounded-[clamp(0.75rem,1vw,1.25rem)] bg-mist">
                      <Image
                        src={person.image}
                        alt={`Portrait of ${person.name}`}
                        fill
                        sizes="(min-width: 768px) 15vw, 144px"
                        className="object-cover object-[50%_20%]"
                      />
                    </div>
                    <div className="flex min-w-0 flex-col">
                      <p className="heading-display text-[clamp(1.125rem,1.55vw,1.75rem)] whitespace-nowrap text-copy">
                        {person.name}
                      </p>
                      <p className="mt-1 text-body-sm font-light text-pretty text-copy">
                        {person.role}
                      </p>
                      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 text-body-sm">
                        <a
                          href={`mailto:${email}?subject=Enquiry`}
                          className="font-medium whitespace-nowrap text-orange-ink underline decoration-orange/40 underline-offset-4 transition-colors hover:decoration-orange"
                        >
                          {email}
                        </a>
                        <Link
                          href={bioHref(slug)}
                          className="font-medium text-copy underline decoration-grey-50 underline-offset-4 transition-colors hover:decoration-navy"
                        >
                          Bio<span className="sr-only"> of {person.name}</span>
                        </Link>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
