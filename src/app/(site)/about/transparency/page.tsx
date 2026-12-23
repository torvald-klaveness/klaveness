import type { Metadata } from "next";
import Link from "next/link";

import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { sectionY } from "@/components/sustainability/blocks";
import { transparencyPage as page } from "@/content/about";
import { sharedOpenGraph } from "@/lib/metadata";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/about/transparency" },
  openGraph: {
    ...sharedOpenGraph,
    title: page.meta.title,
    description: page.meta.description,
    url: "/about/transparency",
  },
};

export default function TransparencyPage() {
  return (
    <>
      <ScrollToTop />
      <section className={`${sectionY} pb-[clamp(3.5rem,6vw,7rem)]`}>
        <div className="container-site">
          <ul className="grid gap-[clamp(1.25rem,2.4vw,2.5rem)] md:grid-cols-2">
            {page.tabs.map((tab) => (
              <li key={tab.href} className="reveal">
                <Link
                  href={tab.href}
                  className="group flex h-full flex-col rounded-media bg-panel p-[clamp(1.5rem,2.6vw,3rem)] transition-colors duration-300 hover:bg-navy hover:text-white"
                >
                  <span className="heading-display text-section">{tab.label}</span>
                  <span className="mt-[clamp(0.75rem,1.2vw,1.25rem)] block text-body font-light text-pretty">
                    {tab.description}
                  </span>
                  <span className="mt-[clamp(1.25rem,2vw,2.25rem)] text-body-sm font-semibold text-orange-ink transition-colors group-hover:text-white">
                    Read more<span className="sr-only"> about {tab.label}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
