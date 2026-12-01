import type { Metadata } from "next";
import Link from "next/link";

import { esgIconColor, esgIcons } from "@/components/icons/sustainability";
import { PageHero } from "@/components/layout/PageHero";
import {
  FocusList,
  Paragraphs,
  Photo,
  SubHeading,
  sectionY,
  split,
} from "@/components/sustainability/blocks";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { esgPage as page, type EsgPillarKey } from "@/content/sustainability";
import { sharedOpenGraph } from "@/lib/metadata";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/sustainability/esg-priorities" },
  openGraph: {
    ...sharedOpenGraph,
    title: page.meta.title,
    description: page.meta.description,
    url: "/sustainability/esg-priorities",
  },
};

/** The pillar's title: serif, like section titles elsewhere, so it never looks like body text. */
function PillarTitle({ children }: { children: string }) {
  return (
    <p className="heading-display text-section text-pretty text-copy">{children}</p>
  );
}

function PillarEyebrow({ pillar, label }: { pillar: EsgPillarKey; label: string }) {
  const Icon = esgIcons[pillar];
  return (
    <Eyebrow
      as="h2"
      id={`${pillar}-title`}
      icon={<Icon className={`size-[1.9em] shrink-0 ${esgIconColor[pillar]}`} />}
    >
      {label}
    </Eyebrow>
  );
}

export default function EsgPage() {
  const { hero, environmental: env, social, governance: gov } = page;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        statement={hero.statement}
        image={hero.image}
        nextId="environmental"
        imagePosition="20% 50%"
        quality={90}
      />

      {/* Environmental */}
      <section
        id="environmental"
        aria-labelledby="environmental-title"
        className={`scroll-mt-16 ${sectionY} pt-[clamp(5rem,9vw,11rem)]`}
      >
        <div className="container-site">
          <div className={`items-start ${split.textImage}`}>
            <div className="reveal">
              <PillarEyebrow pillar="environmental" label={env.label} />
              <div className="mt-[clamp(1.5rem,2.6vw,3rem)]">
                <PillarTitle>{env.heading}</PillarTitle>
                <Paragraphs
                  items={env.paragraphs}
                  className="mt-[clamp(1.25rem,2vw,2.25rem)] space-y-[1.15em]"
                />
                <FocusList items={env.focus} label="How we do this" />
              </div>
            </div>
            <Photo
              image={env.image}
              alt={env.imageAlt}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="md:mt-[clamp(1rem,1.6vw,2rem)]"
            />
          </div>
        </div>
      </section>

      {/* Social */}
      <section id="social" aria-labelledby="social-title" className={`scroll-mt-16 ${sectionY}`}>
        <div className="container-site">
          {/* One photo + text pair like the other pillars, mirrored (photo left) for a zig-zag rhythm. */}
          <div className={`items-start ${split.imageText}`}>
            <Photo
              image={social.image}
              alt={social.imageAlt}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="order-2 md:order-none md:mt-[clamp(1rem,1.6vw,2rem)]"
            />
            <div className="reveal">
              <PillarEyebrow pillar="social" label={social.label} />
              <div className="mt-[clamp(1.5rem,2.6vw,3rem)]">
                <PillarTitle>{social.working.heading}</PillarTitle>
                <Paragraphs
                  items={social.working.paragraphs}
                  className="mt-[clamp(1.25rem,2vw,2.25rem)] space-y-[1.15em]"
                />
              </div>
              <div className="mt-[1.6em]">
                <SubHeading>{social.beyond.heading}</SubHeading>
                <Paragraphs items={social.beyond.paragraphs} className="space-y-[1.15em]" />
              </div>
              <FocusList items={social.focus} label="Areas of focus" />
            </div>
          </div>
        </div>
      </section>

      {/* Governance */}
      <section
        id="governance"
        aria-labelledby="governance-title"
        className={`scroll-mt-16 ${sectionY} pb-[clamp(6rem,10vw,12rem)]`}
      >
        <div className="container-site">
          <div className={`items-start ${split.textImage}`}>
            <div className="reveal">
              <PillarEyebrow pillar="governance" label={gov.label} />
              <div className="mt-[clamp(1.5rem,2.6vw,3rem)]">
                <PillarTitle>{gov.heading}</PillarTitle>
                <Paragraphs
                  items={gov.paragraphs}
                  className="mt-[clamp(1.25rem,2vw,2.25rem)] space-y-[1.15em]"
                />
                <FocusList items={gov.focus} label="Areas of focus" />
                <p className="mt-[1.6em] text-body font-light text-copy">
                  {gov.structureNote.text}{" "}
                  <Link
                    href={gov.structureNote.href}
                    className="text-orange-ink underline decoration-orange/40 underline-offset-4 transition-colors hover:decoration-orange"
                  >
                    {gov.structureNote.linkLabel}
                    <span className="sr-only"> (Governance)</span>
                  </Link>
                  .
                </p>
              </div>
            </div>
            <Photo
              image={gov.image}
              alt={gov.imageAlt}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="md:mt-[clamp(1rem,1.6vw,2rem)]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
