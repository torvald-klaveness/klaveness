import type { Metadata } from "next";

import { TeamDirectory } from "@/components/contact/TeamDirectory";
import { PageHero } from "@/components/layout/PageHero";
import { sectionY } from "@/components/sustainability/blocks";
import { contactPages, teamPage as page } from "@/content/contact";
import { people, type PersonSlug } from "@/content/leadership";
import { teamSections } from "@/content/team";
import { sharedOpenGraph } from "@/lib/metadata";
import { SectionLinks } from "@/components/layout/SectionLinks";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: contactPages.team.href },
  openGraph: {
    ...sharedOpenGraph,
    title: page.meta.title,
    description: page.meta.description,
    url: contactPages.team.href,
  },
};

/** Executive Committee names open their bio in a panel on this page. */
const bios = Object.fromEntries(
  (Object.keys(people) as PersonSlug[])
    .filter((slug) => people[slug].group === "leadership")
    .map((slug) => [people[slug].name, slug]),
) as Record<string, PersonSlug>;

export default function TeamPage() {
  const { hero } = page;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        statement={hero.statement}
        image={hero.image}
        nextId="directory"
        imagePosition="50% 50%"
      />

      <section
        id="directory"
        aria-label="Team directory"
        className={`scroll-mt-16 ${sectionY} pt-[clamp(3rem,5.5vw,6.5rem)] pb-[clamp(3.5rem,6vw,7rem)]`}
      >
        <div className="container-site">
          <TeamDirectory
            sections={teamSections}
            bios={bios}
            officesHref={contactPages.offices.href}
          />
        </div>
      </section>

      <SectionLinks section="contact" current="/contact/team" />
    </>
  );
}
