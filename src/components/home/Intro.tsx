import Link from "next/link";

import { ArrowRight, pillarIcons } from "@/components/icons";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { home } from "@/content/home";

export function Intro() {
  const { intro, entryPoints } = home;

  return (
    <section
      id="who-we-are"
      aria-labelledby="who-we-are-title"
      className="scroll-mt-16 pt-28 pb-12 md:pt-40 md:pb-16"
    >
      <div className="container-site">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="reveal md:col-span-7">
            <Eyebrow>{intro.eyebrow}</Eyebrow>
            <h2 id="who-we-are-title" className="heading-display mt-8 text-section text-copy">
              {intro.title}
            </h2>
            <div className="mt-8 max-w-[44rem]">
              {intro.story.map((paragraph) => (
                <p key={paragraph} className="prose-soft text-body not-first:mt-5">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <div className="reveal reveal-delay-1 md:col-span-4 md:col-start-9 md:pt-16">
            <ArrowLink href={intro.link.href} className="mt-6">
              {intro.link.label}
            </ArrowLink>
          </div>
        </div>

        {/* Entry points: News, Trading Efficiency, Our people. Three cards, each a whole link. */}
        <ul className="mt-20 grid gap-[clamp(1rem,1.6vw,2rem)] md:mt-28 md:grid-cols-3">
          {entryPoints.map((entry, index) => {
            const Icon = pillarIcons[entry.icon];
            return (
              <li key={entry.title} className={`reveal ${index ? `reveal-delay-${index}` : ""}`}>
                <Link
                  href={entry.href}
                  className="group relative flex h-full flex-col items-center overflow-hidden rounded-media bg-white px-6 pt-[clamp(2.25rem,3vw,3.5rem)] pb-[clamp(1.75rem,2.4vw,2.75rem)] text-center shadow-[0_1.25rem_2.5rem_-1.75rem_rgb(0_20_70/0.35)] ring-1 ring-navy/10 transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_1.75rem_3rem_-1.75rem_rgb(0_20_70/0.45)]"
                >
                  {/* Thin accent along the top edge: navy, orange on hover. */}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-[3px] bg-navy transition-colors duration-500 group-hover:bg-orange"
                  />
                  <span className="flex size-[clamp(4rem,4.8vw,5.5rem)] items-center justify-center rounded-full bg-navy text-white">
                    <Icon className="size-[clamp(2.4rem,2.9vw,3.3rem)]" strokeWidth={1.4} />
                  </span>
                  <h3 className="heading-display mt-[clamp(1.25rem,1.8vw,2rem)] text-[clamp(1.375rem,1.7vw,2rem)] text-copy">
                    {entry.title}
                  </h3>
                  <span className="mt-[clamp(1rem,1.5vw,1.75rem)] inline-flex items-center gap-2 text-label font-semibold text-copy">
                    Read more<span className="sr-only"> about {entry.title}</span>
                    <ArrowRight className="size-[1.1em] text-orange transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
