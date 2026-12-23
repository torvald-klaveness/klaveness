import type { Metadata } from "next";

import { PeopleDirectory } from "@/components/about/PeopleDirectory";
import { SectionIntro, sectionY } from "@/components/sustainability/blocks";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LinkedText } from "@/components/ui/LinkedText";
import { RichText } from "@/components/ui/RichText";
import { governancePage as page } from "@/content/about";
import { bioHref, boardPage, people, type PersonSlug } from "@/content/leadership";
import { sharedOpenGraph } from "@/lib/metadata";

// People named in the principles link to their bio (board and leadership pages).
const personLinks = Object.fromEntries(
  (Object.keys(people) as PersonSlug[]).map((slug) => [people[slug].name, bioHref(slug)]),
);

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/about/transparency/governance" },
  openGraph: {
    ...sharedOpenGraph,
    title: page.meta.title,
    description: page.meta.description,
    url: "/about/transparency/governance",
  },
};

export default function GovernancePage() {
  const { hero, principles } = page;

  return (
    <>
      <section aria-labelledby="governance-title" className="pt-[clamp(3rem,5.5vw,6.5rem)]">
        <div className="container-site">
          <Eyebrow as="h2" id="governance-title">
            {hero.eyebrow}
          </Eyebrow>
          <p className="reveal mt-[clamp(1.5rem,2.6vw,3rem)] max-w-[60rem] font-serif text-quote font-light text-pretty text-copy">
            <RichText line={hero.statement} strongClassName="font-bold" />
          </p>
        </div>
      </section>

      {/* Structure and principles: heading stays in view while the list scrolls. */}
      <section
        id="principles"
        aria-labelledby="principles-title"
        className={`scroll-mt-28 ${sectionY}`}
      >
        <div className="container-site grid gap-[clamp(2rem,4vw,5rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
          <SectionIntro
            id="principles-title"
            eyebrow={principles.eyebrow}
            statement={principles.title}
            className="reveal self-start md:sticky md:top-28"
          />
          <ol className="border-b border-grey-50/70">
            {principles.items.map((item, index) => (
              <li
                key={item.slice(0, 32)}
                className="reveal grid grid-cols-[clamp(2rem,3.4vw,3.75rem)_1fr] gap-[clamp(0.75rem,1.4vw,1.5rem)] border-t border-grey-50/70 py-[clamp(1.25rem,2vw,2.25rem)]"
              >
                <span className="pt-[0.35em] text-eyebrow font-medium text-orange-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-body font-light text-pretty text-copy">
                  <LinkedText text={item} links={personLinks} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${sectionY} pb-[clamp(3.5rem,6vw,7rem)]`}>
        <div className="container-site">
          <PeopleDirectory teams={boardPage.teams} />
        </div>
      </section>
    </>
  );
}
