import type { StaticImageData } from "next/image";

import { officesPage, teamPage } from "@/content/contact";

export type SectionLink = { label: string; href: string; image: StaticImageData };

/**
 * "More about …" rows at the end of each page in a section, like "More about
 * careers": the section's other pages, each with its hero photo.
 */
export const sectionLinks = {
  contact: {
    title: "More ways to reach us",
    pages: [
      { label: "Offices", href: "/contact/offices", image: officesPage.hero.image },
      { label: "Team directory", href: "/contact/team", image: teamPage.hero.image },
    ],
  },
} satisfies Record<string, { title: string; pages: SectionLink[] }>;
