"use client";

import Image from "next/image";

import { BioPanel, useBioPanels } from "@/components/about/BioPanel";
import { people, type Team } from "@/content/leadership";

/**
 * Leadership teams as portrait cards. A card opens that person's bio in a
 * side panel (native <dialog>: focus trap, Esc and screen-reader support).
 * The URL hash follows the open bio (#ernst-meyer), so bios can be linked to —
 * the old klaveness.com bio pages redirect here.
 */
export function PeopleDirectory({ teams }: { teams: readonly Readonly<Team>[] }) {
  const { register, open, onClose } = useBioPanels();

  const slugs = [...new Set(teams.flatMap((team) => team.members))];

  return (
    <>
      {teams.map((team) => {
        const compact = team.layout === "compact";
        return (
          <section
            key={team.id}
            id={team.id}
            aria-labelledby={`${team.id}-title`}
            className="scroll-mt-24 py-[clamp(3rem,5vw,6rem)] first:pt-0 last:pb-0"
          >
            <h2 id={`${team.id}-title`} className="reveal heading-display text-section text-copy">
              {team.title}
            </h2>
            <ul
              // Each card spans three shared rows (photo, name, role), so names and
              // roles line up across a row even when a name wraps to two lines.
              className={`mt-[clamp(1.75rem,3vw,3.5rem)] grid grid-cols-2 gap-x-[clamp(1rem,2vw,2.5rem)] gap-y-[clamp(2rem,3.4vw,4rem)] ${
                compact ? "md:grid-cols-4 lg:grid-cols-4" : "md:grid-cols-3 lg:grid-cols-3"
              }`}
            >
              {team.members.map((slug, index) => {
                const person = people[slug];
                return (
                  <li
                    key={slug}
                    className={`reveal row-span-3 grid grid-rows-subgrid gap-y-0 ${index % 4 ? `reveal-delay-${Math.min(index % 4, 2)}` : ""}`}
                  >
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => open(slug)}
                      className="group row-span-3 grid w-full grid-rows-subgrid gap-y-0 text-left"
                    >
                      <span className="relative block aspect-[4/5] overflow-hidden rounded-media bg-mist">
                        <Image
                          src={person.image}
                          alt=""
                          fill
                          placeholder="blur"
                          sizes={
                            compact
                              ? "(min-width: 1024px) 18vw, (min-width: 768px) 30vw, 46vw"
                              : "(min-width: 1024px) 23vw, (min-width: 768px) 30vw, 46vw"
                          }
                          className="object-cover object-[50%_20%] transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
                        />
                        <span
                          aria-hidden
                          className="absolute right-3 bottom-3 inline-flex size-9 items-center justify-center rounded-full bg-white text-navy shadow-sm transition-transform duration-500 ease-out-expo group-hover:rotate-90"
                        >
                          <svg
                            viewBox="0 0 16 16"
                            className="size-3.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          >
                            <path d="M8 2v12M2 8h12" />
                          </svg>
                        </span>
                      </span>
                      <span
                        className={`heading-display mt-[clamp(0.9rem,1.3vw,1.5rem)] block text-copy ${
                          compact
                            ? "text-[clamp(1.0625rem,1.3vw,1.5rem)]"
                            : "text-[clamp(1.125rem,1.55vw,1.875rem)]"
                        }`}
                      >
                        {person.name}
                      </span>
                      <span className="mt-1.5 block text-body-sm font-light text-pretty text-copy">
                        {person.role}
                      </span>
                      <span className="sr-only">: read bio</span>
                    </button>
                  </li>
                );
              })}
              {/* A thin orange rule fills the empty slots after a short last row (three-column layout). */}
              {team.fillLastRow && !compact && team.members.length % 3 ? (
                <li
                  aria-hidden
                  className="reveal row-span-3 hidden grid-rows-subgrid gap-y-0 md:grid"
                  style={{ gridColumn: `span ${3 - (team.members.length % 3)}` }}
                >
                  <span className="flex items-center justify-center">
                    <span className="h-px w-3/5 bg-orange" />
                  </span>
                </li>
              ) : null}
            </ul>
          </section>
        );
      })}

      {slugs.map((slug) => (
        <BioPanel key={slug} slug={slug} register={register} onClose={onClose} />
      ))}
    </>
  );
}
