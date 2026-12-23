import Image from "next/image";
import Link from "next/link";

import { ArrowRight } from "@/components/icons";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { sectionLinks } from "@/content/section-links";

/** "More about …" links to the other pages of a section, shown at the end of each (same look as CareersNav). */
export function SectionLinks({
  section,
  current,
}: {
  section: keyof typeof sectionLinks;
  current: string;
}) {
  const { title, pages } = sectionLinks[section];
  const others = pages.filter((page) => page.href !== current);
  const id = `${section}-links-title`;

  return (
    <nav
      aria-labelledby={id}
      className="border-t border-grey-50/70 bg-panel py-[clamp(4rem,6vw,7rem)]"
    >
      <div className="container-site">
        <Eyebrow as="h2" id={id}>
          {title}
        </Eyebrow>
        <ul className="mt-[clamp(1.5rem,2.6vw,3rem)] grid gap-[clamp(1rem,1.6vw,2rem)] sm:grid-cols-3">
          {others.map((page) => (
            <li key={page.href}>
              <Link href={page.href} className="group block">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-media bg-mist">
                  <Image
                    src={page.image}
                    alt=""
                    fill
                    placeholder="blur"
                    sizes="(min-width: 640px) 31vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-navy/25 transition-colors duration-500 group-hover:bg-navy/10"
                  />
                </span>
                <span className="mt-[clamp(0.75rem,1.2vw,1.25rem)] flex items-center justify-between gap-3">
                  <span className="heading-display text-[clamp(1.125rem,1.55vw,1.75rem)] text-copy">
                    {page.label}
                  </span>
                  <ArrowRight className="size-[clamp(1.1rem,1.3vw,1.5rem)] shrink-0 text-orange transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
