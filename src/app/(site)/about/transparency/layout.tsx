import type { Metadata } from "next";
import type { ReactNode } from "react";

import { PageHero } from "@/components/layout/PageHero";
import { PageTabs } from "@/components/layout/PageTabs";
import { transparencyPage as page } from "@/content/about";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
};

/**
 * Hero, short intro and the Governance / Compliance sub-menu stay in place;
 * only the page below the sub-menu changes.
 */
export default function TransparencyLayout({ children }: { children: ReactNode }) {
  const { hero, intro, tabs } = page;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        statement={hero.statement}
        image={hero.image}
        nextId="transparency-intro"
        imagePosition="50% 50%"
      />

      <section
        id="transparency-intro"
        className="scroll-mt-16 pt-[clamp(3rem,5.5vw,6.5rem)] pb-[clamp(2rem,3.5vw,4rem)]"
      >
        <div className="container-site">
          <p className="reveal max-w-[56rem] font-serif text-quote font-light text-pretty text-copy">
            {intro}
          </p>
        </div>
      </section>

      <PageTabs label="Transparency" items={tabs} />

      {children}
    </>
  );
}
