import clinkerImage from "@/assets/images/news/clinker-shipment.webp";
import digitalShipImage from "@/assets/images/sustainability/stakeholders-digital-ship.webp";
import heroImage from "@/assets/images/trading-efficiency/hero.webp";
import approachImage from "@/assets/images/trading-efficiency/our-approach.webp";
import reportCoverImage from "@/assets/images/trading-efficiency/report/report-cover.webp";
import reportHeroImage from "@/assets/images/trading-efficiency/report/hero-wave.webp";
import type { RichLine } from "@/content/types";

/*
 * Trading Efficiency — client's draft text (Trading Efficiency_NewPage.docx,
 * October 2026, marked "work in progress"). Images are from the current site
 * until the client supplies their own.
 */
/**
 * The Trading Efficiency section: its pages, in menu order. The navigation box
 * at the end of every page in the section is built from this list.
 */
export const tradingEfficiencySection = {
  eyebrow: "Trading efficiency",
  title: "Resources",
  body: "Trading efficiency represents one of the largest opportunities for value creation in shipping. Explore our research, insights, and industry perspectives on the challenges and opportunities ahead.",
  pages: [
    { label: "Our direction", href: "/trading-efficiency" },
    { label: "Our definition", href: "/trading-efficiency/explained" },
    { label: "Customer stories", href: "/trading-efficiency/customer-stories" },
    { label: "Thought leadership", href: "/trading-efficiency/thought-leadership" },
    { label: "Download report", href: "/trading-efficiency/report", download: true },
  ],
} as const;

/** Sub-menu at the top of the Trading Efficiency page: links to its sections, ending with the resources box. */
export const tradingEfficiencySubmenu = [
  { label: "Introduction", href: "#intro" },
  { label: "Why it matters", href: "#why-it-matters" },
  { label: "The opportunity", href: "#the-opportunity" },
  { label: "Why now", href: "#why-now" },
  { label: "Our approach", href: "#our-approach" },
  { label: "Resources", href: "#resources" },
] as const;

export const tradingEfficiencyPage = {
  href: "/trading-efficiency",
  meta: {
    title: "Trading Efficiency",
    description:
      "Improving the nature of shipping through trading efficiency: why it matters, the opportunity, where inefficiencies exist, and Klaveness’ approach.",
  },
  hero: {
    eyebrow: "Trading Efficiency",
    statement: [
      { text: "Improving the nature of shipping through " },
      { text: "trading efficiency", strong: true },
    ] satisfies RichLine,
    image: heroImage,
  },
  intro: {
    eyebrow: "Trading efficiency",
    // One-line summary from the internal "Our strategic direction" page (December 2026).
    statement:
      "Trading efficiency is how we look for better ways to create value across the wider shipping system.",
    paragraphs: [
      "Shipping moves the world’s food, energy, and raw materials. It is one of the most efficient industries in the world. Yet significant inefficiencies remain across the maritime value chain.",
      "Every day, decisions are made about how cargo is bought, sold, transported, stored, and delivered. Too often, those decisions are optimized for individual contracts, vessels, or organizations rather than the wider supply chain.",
      "At Klaveness, we believe greater value can be created when decisions are optimized across the broader shipping ecosystem. Improving trading efficiency is our approach to addressing these inefficiencies and creating better outcomes across the maritime value chain.",
    ],
    image: clinkerImage,
    imageAlt: "Deck view of a bulk carrier loading cement clinker from barges in Cam Pha, Vietnam",
  },
  whyItMatters: {
    eyebrow: "Why it matters",
    title: "Shipping works well, but the wider system can work better.",
    paragraphs: [
      "The shipping industry is facing growing pressure to reduce emissions, improve resilience, manage volatility, and control costs. At the same time, supply chains are becoming increasingly complex and interconnected.",
      "Many of these challenges cannot be solved by a single company acting alone. They require better coordination, stronger incentives, improved visibility, and smarter decision-making across the wider value chain.",
      "Improving trading efficiency helps create better outcomes for customers while supporting more resilient, decarbonized, and cost-effective supply chains.",
    ],
  },
  opportunity: {
    eyebrow: "Our research",
    title: "The opportunity",
    paragraphs: [
      [
        {
          text: "Klaveness reviewed around 50 potential sources of inefficiency across global dry bulk and tanker markets, and assessed 14 of them in detail, to better understand where value is lost and where opportunities exist to improve performance.",
        },
      ],
      [
        {
          text: "The findings confirmed that substantial value remains trapped in the system. Our analysis identified approximately ",
        },
        {
          text: "USD 7 billion in addressable value potential, equivalent to roughly 5–10% of total freight spend.",
          strong: true,
        },
      ],
      [
        {
          text: "This potential is not concentrated in one area or one solution. It is distributed across the shipping ecosystem, creating opportunities for new business models, better incentives, stronger collaboration, and improved use of data and technology.",
        },
      ],
    ] satisfies RichLine[],
    // As in the report: the figure is a potential, not a forecast.
    caveat:
      "The ~USD 7bn is addressable potential, not a net savings forecast: estimates differ in scope and overlaps are not removed.",
    // The two figures from the paragraph above, shown large.
    figures: [
      {
        value: 7,
        prefix: "USD ",
        suffix: "bn",
        label: "Quantified addressable value potential, approximately",
      },
      { display: "5–10%", label: "Of total freight spend" },
      {
        display: "USD 20bn",
        label:
          "We believe there is upwards of this in further value that has not yet been quantified",
      },
    ],
    // Client: "See report here (link)".
    report: {
      label: "Request the Trading Efficiency Report",
      href: "/trading-efficiency/report",
    } as { label: string; href: string } | null,
  },
  whyNow: {
    eyebrow: "Market trends",
    title: "Why now",
    paragraphs: [
      "Supply chains are becoming increasingly complex, expectations around resilience and transparency are growing, and the transition to lower-emission shipping is accelerating.",
      "At the same time, advances in digital technology, data availability, and connectivity are providing new opportunities to improve how decisions are made across the value chain. Better visibility into cargo flows, vessel movements, and supply chain performance is making inefficiencies easier to identify and address.",
      "Together, these trends are creating a stronger incentive, and a greater ability, for companies to look beyond individual transactions and focus on the performance of the wider system.",
    ],
    image: digitalShipImage,
    imageAlt: "Digital illustration of a cargo ship drawn in lines of blue light on a dark sea",
  },
  approach: {
    eyebrow: "Our direction",
    title: "Our approach",
    paragraphs: [
      "Trading efficiency sits at the center of Klaveness’ corporate direction and our vision to improve the nature of shipping.",
      "We believe it represents one of the largest opportunities for value creation in shipping. While technology and innovation will play an important role, many of the greatest opportunities will require collaboration across the wider industry.",
      "Through our businesses, partnerships, and continued investment in innovation, we aim to contribute to this development and help advance trading efficiency across global seaborne supply chains.",
    ],
    // "Our way of working", from the internal Trading Efficiency pages.
    loop: {
      steps: [
        { label: "See", text: "Identify an inefficiency" },
        { label: "Try", text: "Test a better approach" },
        { label: "Learn", text: "Understand what creates value" },
        { label: "Build", text: "Scale what works" },
      ],
    },
    image: approachImage,
    imageAlt: "Two Klaveness colleagues looking at a laptop together in the office",
  },
} as const;

/*
 * The Trading Efficiency Report landing page, carried over from the old site's
 * klaveness.com/trading-efficiency-report-download (November 2026), in the new
 * site's section style. Requests go to the same HubSpot form as before.
 */
export const tradingEfficiencyReport = {
  href: "/trading-efficiency/report",
  meta: {
    title: "Trading Efficiency Report",
    description:
      "The cost of trading inefficiency in dry bulk and tanker shipping: a Torvald Klaveness study into value creation potential. Request your copy of the report.",
  },
  hero: {
    eyebrow: "Trading Efficiency Report",
    statement: [
      { text: "A study into " },
      { text: "value creation potential", strong: true },
    ] satisfies RichLine,
    image: reportHeroImage,
  },
  study: {
    eyebrow: "The study",
    statement: "The cost of trading inefficiency in dry bulk and tanker shipping",
    points: [
      {
        title: "What we did",
        body: "Looked at bulk shipping from the cargo owner’s perspective, explored around 50 possible sources of inefficiency in dry bulk and product tanker shipping, and took a closer look at 14 of them.",
      },
      {
        title: "Why we did it",
        body: "To understand where friction in shipping adds avoidable cost, see how large it is, and to build a solid, evidence-based understanding of trading efficiency in bulk shipping.",
      },
      {
        title: "What we found",
        body: "Commercial decisions, how vessels are used and how ports are coordinated all add significant avoidable cost. Inventory buffers add further cost beyond freight.",
      },
    ],
    link: { label: "Request your copy", href: "#request" },
  },
  figures: {
    eyebrow: "Key figures",
    identified: { label: "Identified potential per year", value: "USD ~10bn" },
    parts: [
      { value: "USD ~7bn", label: "Quantified" },
      { value: "USD ~3bn", label: "Identified, not yet quantified" },
    ],
    // Quantified areas, from the report's summary (internal "Our strategic direction" page).
    areas: {
      caption: "Largest quantified areas, USD per year",
      items: [
        { label: "Excess transaction costs", value: 1.6 },
        { label: "Unrealized vessel upsizing potential", value: 1.4 },
        { label: "Unrealized vessel intake potential", value: 1.0 },
        { label: "Unrealized arrival time optimization", value: 0.7 },
      ],
    },
    caveat:
      "Addressable potential, not a net savings forecast: estimates differ in scope and overlaps are not removed.",
  },
  request: {
    eyebrow: "Download the report",
    title: "Request your copy today",
    image: reportCoverImage,
    imageAlt:
      "Three printed copies of the report ‘A study into value creation potential: the cost of trading inefficiency in dry bulk and tanker shipping’",
    hubspot: { portalId: "4605420", formId: "e3ae1977-ed61-40e7-a0d9-8124286072fc", region: "na1" },
  },
} as const;
