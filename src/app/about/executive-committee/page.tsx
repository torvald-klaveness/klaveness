import type { Metadata } from "next";

import { PeopleDirectory } from "@/components/about/PeopleDirectory";
import { PageHero } from "@/components/layout/PageHero";
import { sectionY } from "@/components/sustainability/blocks";
import { boardPage, leadershipPage as page } from "@/content/leadership";
import { sharedOpenGraph } from "@/lib/metadata";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/about/executive-committee" },
  openGraph: {
    ...sharedOpenGraph,
    title: page.meta.title,
    description: page.meta.description,
    url: "/about/executive-committee",
  },
};

export default function LeadershipPage() {
  const { hero, teams } = page;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        statement={hero.statement}
        image={hero.image}
        nextId="executive-committee"
        imagePosition="50% 50%"
      />
      <div
        className={`container-site ${sectionY} pt-[clamp(3rem,5.5vw,6.5rem)] pb-[clamp(3.5rem,6vw,7rem)]`}
      >
        <PeopleDirectory teams={[...teams, ...boardPage.teams]} />
      </div>
    </>
  );
}
