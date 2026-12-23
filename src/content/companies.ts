import baumarineFleetImage from "@/assets/images/companies/baumarine/fleet.webp";
import baumarineHeroImage from "@/assets/images/companies/baumarine/hero-propeller.webp";
import baumarineTeamImage from "@/assets/images/companies/baumarine/michael-jorgensen-waterfront.webp";
import ignacioPizarroImage from "@/assets/images/companies/klaveness-dry-bulk/ignacio-pizarro.jpg";
import jitenMehraImage from "@/assets/images/companies/klaveness-dry-bulk/jiten-mehra.webp";
import peterBekkestadImage from "@/assets/images/companies/klaveness-dry-bulk/peter-bekkestad.webp";
import petterMarkussenImage from "@/assets/images/companies/klaveness-dry-bulk/petter-markussen.webp";
import michaelJorgensenImage from "@/assets/images/companies/klaveness-dry-bulk/michael-jorgensen.webp";
import charteringHeroImage from "@/assets/images/companies/klaveness-dry-bulk/chartering-grain-loading.webp";
import heroImage from "@/assets/images/companies/klaveness-dry-bulk/hero-operations.webp";
import kdbHeroImage from "@/assets/images/home/klaveness-dry-bulk.webp";
import teamImage from "@/assets/images/companies/klaveness-dry-bulk/colleague-at-screens.webp";
import financeHeroImage from "@/assets/images/companies/klaveness-finance/hero.webp";
import financeInvestmentImage from "@/assets/images/companies/klaveness-finance/investment.webp";
import scoutdiLogo from "@/assets/images/companies/klaveness-finance/scoutdi-logo-white.png";
import stainlessTankersLogo from "@/assets/images/companies/klaveness-finance/stainless-tankers-logo-white.png";
import financeTeamImage from "@/assets/images/companies/klaveness-finance/notebook.webp";
import { people, type PersonSlug } from "@/content/leadership";
import type { RichLine } from "@/content/types";

/**
 * Klaveness Dry Bulk as a hub: its pages share one sub-menu under each hero,
 * so the section reads as a site within the site. Overview is set in a heavier weight.
 */
export const dryBulkHub = {
  pages: [
    { label: "Overview", href: "/companies/klaveness-dry-bulk", emphasis: true },
    { label: "Klaveness Chartering", href: "/companies/klaveness-dry-bulk/chartering" },
    { label: "Baumarine by Klaveness", href: "/companies/klaveness-dry-bulk/baumarine" },
  ],
} as const;

/*
 * Content from the current klaveness.com/businesses/klaveness-dry-bulk page,
 * presented in the new design. Left out until their pages exist on the new
 * site: the VEP calculator banner and the Knowledge hub.
 */
export const dryBulkPage = {
  meta: {
    title: "Klaveness Dry Bulk",
    description:
      "Klaveness Dry Bulk is a leading operator in the global dry bulk industry and manager of the world’s largest Panamax pool — smarter operations through collaboration and innovation.",
  },
  hero: {
    eyebrow: "Klaveness Dry Bulk",
    statement: [
      { text: "Smarter operations through " },
      { text: "collaboration and innovation", strong: true },
    ] satisfies RichLine,
    image: kdbHeroImage,
  },
  intro: {
    eyebrow: "Our business",
    title: "Much more than your traditional operator",
    paragraphs: [
      "At Klaveness Dry Bulk, we believe that commercial shipping can be smarter, more collaborative, and deliver greater value across the maritime ecosystem.",
      "Yet the reality is that freight markets are highly competitive, where standard contracts and price-driven decisions often dominate. In this environment, differentiation can be limited and value is easily lost.",
    ],
    approach: {
      heading: "Our approach is different",
      points: [
        "We offer alternative freight structures that go beyond traditional market contracts.",
        "We combine market expertise with digital enablement to reduce trading inefficiencies.",
        "We build partnerships focused on performance across cycles and long-term value creation.",
      ],
    },
    closing:
      "As a leading operator in the global dry bulk industry and manager of the world’s largest Panamax pool, we aim to align cargo and vessel economics through disciplined execution and differentiated structures.",
    image: heroImage,
    imageAlt: "Klaveness Dry Bulk colleagues discussing market data on large screens in the operations room",
  },
  management: {
    eyebrow: "Leadership",
    title: "Management team",
    people: [
      {
        name: "Michael Jørgensen",
        role: "Executive Vice President, Head of Dry Bulk",
        office: "Singapore",
        image: michaelJorgensenImage,
        imageAlt: "Portrait of Michael Jørgensen",
        focus: "50% 50%",
      },
      {
        name: "Jiten Mehra",
        role: "Vice President, Head of Dry Bulk Operations",
        office: "Singapore",
        image: jitenMehraImage,
        imageAlt: "Portrait of Jiten Mehra, smiling, in a dark jacket and white shirt",
        focus: "50% 50%",
      },
      {
        name: "Peter Bekkestad",
        role: "Vice President, Head of Financial Trading and Bunker",
        office: "Dubai",
        image: peterBekkestadImage,
        imageAlt: "Portrait of Peter Bekkestad in a dark jacket and striped shirt",
        focus: "50% 50%",
      },
      {
        name: "Petter Markussen",
        role: "Vice President, Head of Performance, Risk and Finance",
        office: "Oslo",
        image: petterMarkussenImage,
        imageAlt: "Portrait of Petter Markussen, smiling, in a dark jacket and light-blue shirt",
        focus: "50% 50%",
      },
    ],
  },
  innovation: {
    eyebrow: "Digital innovation",
    title: "Innovation is in our DNA",
    paragraphs: [
      "Since 1946, Klaveness has looked for better ways of doing things. At Klaveness Dry Bulk, that means questioning how freight is planned, traded and carried: keeping what works, challenging what doesn’t, and looking for solutions that last rather than quick fixes.",
      "Much of this starts with our customers. In dedicated workshops, we sit down with cargo owners and shipowners to look at the full life of a freight decision, from early planning and documentation to freight structures and their financial impact, and to find where value is being lost.",
      "Internally, BulkView is our sandbox for testing new ideas in practice. Tools such as Trading Optimizer help our chartering teams understand market dynamics and adjust their strategies, and when an idea proves its value beyond a single use, it is developed further, as Pre-Vetting was when it moved from Klaveness Dry Bulk to Klaveness Digital.",
    ],
    image: teamImage,
    imageAlt:
      "A Klaveness Dry Bulk colleague working at his desk, with market dashboards and a weather map on his screens",
  },
} as const;

/* Klaveness Chartering: the "Our services" section of the Klaveness Dry Bulk page, as its own page. */
export const charteringPage = {
  meta: {
    title: "Klaveness Chartering",
    description:
      "Klaveness Chartering delivers freight solutions to cargo owners and shipowners across the global dry bulk market, with 80 years of experience.",
  },
  hero: {
    eyebrow: "Klaveness Chartering",
    statement: [
      { text: "Freight solutions for " },
      { text: "cargo owners and shipowners", strong: true },
      { text: " across the global dry bulk market" },
    ] satisfies RichLine,
    image: charteringHeroImage,
  },
  services: {
    eyebrow: "Our services",
    title: "Klaveness Chartering",
    paragraphs: [
      "With a proven track record spanning 80 years, we deliver freight solutions to cargo owners and shipowners across the global dry bulk market.",
      "We work to understand each customer’s specific needs, tailoring our approach to unlock new business models and revenue opportunities.",
      "Whether it’s optimizing contract timing for shipowners or enhancing freight efficiency for charterers, we ensure no value is left on the table.",
    ],
    stats: [
      { value: 50, prefix: "≈", suffix: "", label: "Vessels managed" },
      { value: 40, prefix: "", suffix: "M", label: "MT of cargo carried" },
      { value: 500, prefix: "", suffix: "", label: "Fixtures per year" },
    ],
    // The old site sets the five cities in bold.
    teams: [
      { text: "Our teams in " },
      { text: "Oslo", strong: true },
      { text: ", " },
      { text: "Dubai", strong: true },
      { text: ", " },
      { text: "Tokyo", strong: true },
      { text: ", " },
      { text: "Singapore", strong: true },
      { text: ", and " },
      { text: "Manila", strong: true },
      {
        text: " operate around the clock to deliver sustainable, high-performance shipping solutions. We are relationship driven, data informed, and execution focused.",
      },
    ] satisfies RichLine,
  },
} as const;

/*
 * Baumarine, Klaveness Dry Bulk's Panamax and Kamsarmax pool. Content from the
 * current klaveness.com/baumarine page, presented in the new design.
 */
export const baumarinePage = {
  meta: {
    title: "Baumarine by Klaveness",
    description:
      "Baumarine, the largest dry bulk Panamax and Kamsarmax pool worldwide, connects shipowners globally. Through close collaboration, scale, and advanced data analytics, we put owners back in control of their assets.",
  },
  hero: {
    eyebrow: "Baumarine by Klaveness",
    statement: [
      { text: "Klaveness is " },
      { text: "the pioneer in pools", strong: true },
      {
        text: ", from designing the first-ever concept in 1963 and through 60 years of successful operations",
      },
    ] satisfies RichLine,
    image: baumarineHeroImage,
  },
  intro: {
    eyebrow: "Our pool",
    title: "Tradition meets innovation in the world of dry bulk shipping",
    paragraphs: [
      "In 1963, the first shipping pool ever was created by shipping visionary Mr. Torvald Klaveness. The idea was spun out of his belief in providing cost-efficient and predictable transport services to his customers, and finding new and creative ways to do so.",
      "In Klaveness we believe in partnerships and collaboration and Baumarine, the largest dry bulk Panamax and Kamsarmax pool worldwide, is our flagship brand, connecting shipowners globally by leveraging our extensive market and industry expertise. In a volatile market where charterers often dictate timing, we empower owners by offering a compelling alternative.",
      "Through close collaboration, scale, and advanced data analytics, we put owners back in control of their assets. Our dedicated operations team ensures the preservation of your valuable assets and the well-being of your crew. We strive to be your trusted partner and closest ally throughout the decision-making process, providing guidance on purchase, employment alternatives, earnings potential, and asset sales.",
      "Welcome to Baumarine, where we truly believe in being Stronger Together.",
    ],
    image: baumarineTeamImage,
    imageAlt: "Michael Jørgensen walking and laughing with a colleague by the waterfront",
  },
  valueProposition: {
    eyebrow: "Value proposition",
    title: "Our unique value proposition to shipowners",
    // Bold lead phrases as on the current page.
    points: [
      [
        { text: "Flexible commitment", strong: true },
        { text: " and exit options for owners’ convenience" },
      ],
      [
        { text: "Enhancing asset value", strong: true },
        { text: " through well-maintained vessels and strategic scheduling" },
      ],
      [
        { text: "Transparent earnings distribution", strong: true },
        { text: ", prioritizing fairness and equality" },
      ],
      [{ text: "Optimal fleet utilization", strong: true }, { text: " and global exposure" }],
      [
        { text: "Comprehensive support", strong: true },
        { text: " from chartering to legal advice, plus market insights and networking" },
      ],
      [
        { text: "Building a strong ship owner community", strong: true },
        { text: " for mutual success and industry impact" },
      ],
    ] satisfies RichLine[],
    // Background under a navy veil, as on the current page.
    image: baumarineFleetImage,
  },
  closing: {
    statement: [
      {
        text: "Pooling assets provides an easier way to consolidate in the market to become bigger, smarter and ",
      },
      { text: "Stronger Together", strong: true },
    ] satisfies RichLine,
  },
  contact: {
    title: "Contact",
    name: "Ignacio Pizarro",
    role: "VP, Global Head of Partner Relations, Baumarine by Klaveness",
    email: "ipi@klaveness.com",
    image: ignacioPizarroImage,
    imageAlt: "Portrait of Ignacio Pizarro, smiling, in a navy jacket and striped shirt",
  },
} as const;

/*
 * Klaveness Finans (formerly Klaveness Holding, moved from About to Companies).
 * Client's revised text, December 2026.
 */
export const financePage = {
  meta: {
    title: "Klaveness Finans",
    description:
      "At Klaveness Finans, we combine a diversified investment portfolio with deep knowledge of shipping and related markets. Our experience and established industry relationships help us identify opportunities where we believe we can create value.",
  },
  hero: {
    eyebrow: "Klaveness Finans",
    statement: [
      { text: "Investing for " },
      { text: "long-term value", strong: true },
    ] satisfies RichLine,
    image: financeHeroImage,
  },
  intro: {
    eyebrow: "Our approach",
    statement:
      "At Klaveness Finans, we combine a diversified investment portfolio with deep knowledge of shipping and related markets.",
    paragraphs: [
      "Our experience and established industry relationships help us identify opportunities where we believe we can create value.",
      "We take a disciplined approach to investing, with a focus on preserving capital, managing risk and maintaining the flexibility to act when new opportunities arise.",
    ],
    image: financeTeamImage,
    imageAlt: "A Torvald Klaveness report lying on a desk next to a laptop",
  },
  investments: {
    eyebrow: "Our portfolio",
    title: "Our investments",
    paragraphs: [
      "Our portfolio spans different asset classes, markets and sectors, balancing diversified financial investments with more targeted opportunities.",
    ],
    image: financeInvestmentImage,
    imageAlt: "Members of the Klaveness investment team at work in the office",
    areas: [
      {
        title: "Financial investments",
        paragraphs: [
          "Our core portfolio consists of equity and fixed-income funds, including actively managed funds and index funds. By investing across different markets, sectors, geographies and currencies, we aim to spread risk and generate returns over time.",
        ],
      },
      {
        title: "Direct investments",
        paragraphs: [
          "We invest directly in selected equities, bonds and companies, particularly within shipping and related sectors where we have extensive experience.",
          "Our industry knowledge, market insight and established relationships across shipping and financial markets help us identify and evaluate investment opportunities.",
        ],
        // White versions of the companies' own logos, for the navy card.
        holdings: {
          label: "Selected investments",
          items: [
            {
              name: "Stainless Tankers",
              href: "https://stainlesstankers.com/",
              logo: stainlessTankersLogo,
            },
            { name: "ScoutDI", href: "https://www.scoutdi.com/", logo: scoutdiLogo },
          ],
        },
      },
      {
        title: "Private equity and real estate",
        paragraphs: [
          "Our portfolio also includes selected investments in private equity, real estate and other less liquid assets, providing further diversification beyond traditional financial markets.",
        ],
      },
    ],
  },
  team: {
    title: "Contact",
    people: [{ slug: "nadia-naess", email: "nan@klaveness.com" }] satisfies {
      slug: PersonSlug;
      email: string;
    }[],
  },
} as const;
