export const site = {
  name: "Torvald Klaveness",
  shortName: "Klaveness",
  tagline: "Improving the nature of shipping",
  description:
    "Klaveness combines maritime expertise, digital capabilities and long-term ownership to build more resilient, efficient and sustainable seaborne supply chains.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.klaveness.com").replace(/\/$/, ""),
  foundingYear: 1946,
  locale: "en_GB",
  linkedin: "https://www.linkedin.com/company/torvald-klaveness",
  headquarters: {
    company: "Torvald Klaveness",
    street: "Drammensveien 260",
    postalCode: "0283",
    city: "Oslo",
    country: "Norway",
    countryCode: "NO",
    postal: "P.O. Box 182 Skøyen, NO-0212 Oslo, Norway",
    phone: "+47 22 52 60 00",
    email: "administration@klaveness.com",
  },
} as const;

export type NavLink = {
  label: string;
  href: string;
  /** Short line shown in the page placeholder and dropdown. */
  description?: string;
  /** Another website (opens in a new tab). */
  external?: boolean;
};

export type NavItem = NavLink & {
  children?: NavLink[];
  /** Only opens its dropdown: there is no page at `href` (which then just groups the section). */
  menuOnly?: boolean;
};

/**
 * Primary navigation, in the order shown in the header. Only built sections
 * get a dropdown; the others link to a single "coming soon" page for now.
 */
export const mainNav: NavItem[] = [
  {
    label: "About",
    href: "/about/about-us",
    children: [
      { label: "About us", href: "/about/about-us" },
      { label: "Leadership", href: "/about/executive-committee" },
      { label: "Financials", href: "/about/financials" },
      { label: "Transparency", href: "/about/transparency" },
    ],
  },
  {
    label: "Companies",
    href: "/companies",
    // Same as the current site: these companies have their own websites.
    children: [
      {
        label: "Klaveness Combination Carriers",
        href: "https://www.combinationcarriers.com",
        external: true,
      },
      { label: "Klaveness Digital", href: "https://www.klavenessdigital.com", external: true },
      { label: "Klaveness Dry Bulk", href: "/companies/klaveness-dry-bulk" },
      { label: "Klaveness Finans", href: "/about/klaveness-finans" },
      { label: "Barklav", href: "https://barklav.ro/", external: true },
    ],
  },
  {
    label: "Our People",
    href: "/careers",
    children: [
      { label: "Careers", href: "/careers" },
      { label: "Working with us", href: "/careers/working-with-us" },
      { label: "Meet our people", href: "/careers/meet-our-people" },
      { label: "Vacancies", href: "/careers/vacancies" },
    ],
  },
  {
    label: "Sustainability",
    href: "/sustainability",
    children: [
      { label: "Overview", href: "/sustainability" },
      { label: "ESG priorities", href: "/sustainability/esg-priorities" },
      { label: "Our stakeholders", href: "/sustainability/stakeholders" },
      { label: "Our partners", href: "/sustainability/partners" },
    ],
  },
  {
    label: "Newsroom",
    href: "/news",
    description: "Stories, announcements and insights from across the Group.",
    children: [
      { label: "Newsroom", href: "/news" },
      { label: "Subscribe", href: "/news#subscribe" },
    ],
  },
  {
    label: "Contact",
    href: "/contact/offices",
    children: [
      { label: "Offices", href: "/contact/offices" },
      { label: "Team directory", href: "/contact/team" },
    ],
  },
];

/**
 * A hub: one topic with several pages that share a sub-menu. Shown as a button
 * after Contact in the header (and last in the mobile menu).
 */
export const hubLink: NavLink = {
  label: "Trading Efficiency",
  href: "/trading-efficiency",
};

export const legalNav: NavLink[] = [
  { label: "Legal notice", href: "/legal-notice" },
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Cookie policy", href: "/cookie-policy" },
];
