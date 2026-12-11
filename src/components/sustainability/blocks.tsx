import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { LinkedText } from "@/components/ui/LinkedText";
import { RichText } from "@/components/ui/RichText";
import type { RichLine } from "@/content/types";

/* Small building blocks shared by the Sustainability, ESG and Stakeholders pages. */

/** Vertical rhythm between sections, as in the XD artboards (~270px at 1920). */
export const sectionY = "py-[clamp(2.75rem,4.5vw,5.5rem)]";

/** Two-column splits from the XD grid: images take 50%, text ~45%. */
export const split = {
  textImage: "grid gap-12 md:grid-cols-[minmax(0,1fr)_50%] md:gap-[5.3%]",
  imageText: "grid gap-12 md:grid-cols-[50%_minmax(0,1fr)] md:gap-[5.3%]",
} as const;
/* Combine with items-start (most sections) or items-center (balanced pairs). */

/**
 * Body paragraphs. An item can be plain text or a RichLine (bold runs);
 * `links` turns the first mention of each phrase into a link.
 */
export function Paragraphs({
  items,
  className = "",
  links,
}: {
  items: readonly (string | RichLine)[];
  className?: string;
  links?: Record<string, string>;
}) {
  return (
    <div className={`text-body font-light text-pretty text-copy ${className}`}>
      {items.map((item, index) => (
        <p key={index}>
          {typeof item !== "string" ? (
            <RichText line={item} />
          ) : links ? (
            <LinkedText text={item} links={links} />
          ) : (
            item
          )}
        </p>
      ))}
    </div>
  );
}

/** Bold sub-heading that sits directly on top of its paragraph (XD: Source Sans 3 Bold 24px). */
export function SubHeading({
  children,
  as: Tag = "h3",
}: {
  children: ReactNode;
  as?: "h3" | "h4";
}) {
  return <Tag className="text-label font-bold text-copy">{children}</Tag>;
}

/**
 * Bulleted list under a section's text. No bold lead-in ("Areas of focus:"):
 * the designer review asked for those to go, so they never compete with the
 * section's title. Pass `label` only for a screen-reader name.
 */
export function FocusList({ items, label }: { items: readonly string[]; label?: string }) {
  return (
    <div className="mt-[1.6em] text-body text-copy">
      <ul aria-label={label} className="list-dots font-light">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

/** Rounded photo with the exact aspect ratio of the XD export (corners are baked in). */
export function Photo({
  image,
  alt,
  sizes,
  className = "",
  quality,
}: {
  image: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
  /** Optimizer quality (75 or 90, see next.config); 90 for detailed images. */
  quality?: 75 | 90;
}) {
  return (
    <div className={`reveal-image overflow-hidden rounded-media ${className}`}>
      <Image
        src={image}
        alt={alt}
        placeholder="blur"
        sizes={sizes}
        quality={quality}
        className="h-auto w-full"
      />
    </div>
  );
}

/**
 * The site's one section opening (designer review, December 2026):
 * the orange-ruled label, then EITHER a serif title OR a serif statement,
 * never both. Body text follows in `Paragraphs`.
 * The title (or, for a statement, the label) is the section's h2 with `id`.
 */
export function SectionIntro({
  eyebrow,
  title,
  statement,
  id,
  className = "",
}: {
  eyebrow: string;
  id: string;
  className?: string;
} & ({ title: ReactNode; statement?: never } | { statement: ReactNode; title?: never })) {
  return (
    <div className={className}>
      {title ? (
        <>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2
            id={id}
            className="heading-display mt-[clamp(1.5rem,2.6vw,3rem)] text-section text-pretty text-copy"
          >
            {title}
          </h2>
        </>
      ) : (
        <>
          <Eyebrow as="h2" id={id}>
            {eyebrow}
          </Eyebrow>
          <p className="mt-[clamp(1.5rem,2.6vw,3rem)] font-serif text-quote font-light text-pretty text-copy">
            {statement}
          </p>
        </>
      )}
    </div>
  );
}
