"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";

import { people, type PersonSlug } from "@/content/leadership";

const isPerson = (value: string): value is PersonSlug => value in people;

/**
 * Open and close the bio panels on a page. The URL hash follows the open bio
 * (#ernst-meyer), so bios can be linked to, and a hash on load opens its panel.
 */
export function useBioPanels() {
  const dialogs = useRef<Partial<Record<PersonSlug, HTMLDialogElement | null>>>({});

  const register = useCallback((slug: PersonSlug, element: HTMLDialogElement | null) => {
    dialogs.current[slug] = element;
  }, []);

  const open = useCallback((slug: PersonSlug) => {
    const dialog = dialogs.current[slug];
    if (!dialog || dialog.open) return;
    dialog.showModal();
    if (window.location.hash !== `#${slug}`) {
      window.history.replaceState(null, "", `#${slug}`);
    }
  }, []);

  // Open the bio named in the URL hash, on load and when the hash changes.
  useEffect(() => {
    const fromHash = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1));
      if (isPerson(slug)) open(slug);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [open]);

  const onClose = useCallback((slug: PersonSlug) => {
    if (window.location.hash === `#${slug}`) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, []);

  return { register, open, onClose };
}

/**
 * One person's bio in a side panel (native <dialog>: focus trap, Esc and
 * screen-reader support). Open it with `open(slug)` from `useBioPanels`.
 */
export function BioPanel({
  slug,
  register,
  onClose,
}: {
  slug: PersonSlug;
  register: (slug: PersonSlug, element: HTMLDialogElement | null) => void;
  onClose: (slug: PersonSlug) => void;
}) {
  const person = people[slug];
  return (
    <dialog
      id={slug}
      ref={(el) => register(slug, el)}
      aria-labelledby={`${slug}-name`}
      onClose={() => onClose(slug)}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="fixed inset-0 m-0 ml-auto h-dvh max-h-none w-full max-w-[min(40rem,100%)] translate-x-full bg-white p-0 text-copy shadow-[-24px_0_80px_-20px_rgb(0_20_70/0.35)] transition-[translate,overlay,display] transition-discrete duration-500 ease-out-expo backdrop:bg-navy/55 backdrop:opacity-0 backdrop:backdrop-blur-[2px] backdrop:transition-[opacity,overlay,display] backdrop:transition-discrete backdrop:duration-500 open:translate-x-0 open:backdrop:opacity-100 starting:open:translate-x-full starting:open:backdrop:opacity-0"
    >
      <div className="flex min-h-full flex-col px-[clamp(1.5rem,3.5vw,3.5rem)] pt-[clamp(1.25rem,2vw,2rem)] pb-[clamp(2rem,4vw,4rem)]">
        <form method="dialog" className="flex justify-end">
          <button
            type="submit"
            aria-label="Close"
            className="inline-flex size-11 items-center justify-center rounded-full border border-grey-50 transition-colors hover:border-navy hover:bg-navy hover:text-white"
          >
            <svg
              viewBox="0 0 16 16"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <path d="m3 3 10 10M13 3 3 13" />
            </svg>
          </button>
        </form>

        <div className="mt-[clamp(1rem,2vw,2rem)] grid grid-cols-[clamp(6.5rem,12vw,10rem)_1fr] items-end gap-[clamp(1rem,2vw,2rem)]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-media bg-mist">
            <Image
              src={person.image}
              alt={`Portrait of ${person.name}`}
              fill
              placeholder="blur"
              sizes="160px"
              className="object-cover object-[50%_20%]"
            />
          </div>
          <div>
            <h2 id={`${slug}-name`} className="heading-display text-title text-copy">
              {person.name}
            </h2>
            <p className="mt-2 flex items-center gap-3 text-body-sm font-medium text-copy">
              <span aria-hidden className="h-px w-6 shrink-0 bg-orange" />
              {person.role}
            </p>
          </div>
        </div>

        <div className="mt-[clamp(1.75rem,3vw,3rem)] space-y-[1em] border-t border-grey-50/70 pt-[clamp(1.5rem,2.6vw,2.5rem)] text-body font-light text-pretty text-copy">
          {person.bio.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </dialog>
  );
}
