import heroStories from "@/assets/images/trading-efficiency/hero.webp";
import baumarineImage from "@/assets/images/trading-efficiency/stories/baumarine-earnings.webp";
import kccImage from "@/assets/images/trading-efficiency/stories/kcc-ldc-pacman.webp";
import clinkerImage from "@/assets/images/trading-efficiency/stories/kdb-clinker.webp";
import pentaImage from "@/assets/images/trading-efficiency/stories/kdb-penta.webp";
import heroThoughtLeadership from "@/assets/images/sustainability/stakeholders-digital-ship.webp";
import scenariosImage from "@/assets/images/trading-efficiency/stories/kd-scenarios.webp";
import vesselChoicesImage from "@/assets/images/trading-efficiency/stories/kd-vessel-choices.webp";
import reportCover from "@/assets/images/trading-efficiency/report/report-cover.webp";
import type { PersonSlug } from "@/content/leadership";
import type { RichLine } from "@/content/types";

/*
 * Customer stories and Thought leadership, the two landing pages under
 * Trading Efficiency (December 2026). Summaries are written for the site;
 * quotes are the speakers' own words from the linked articles.
 */

export type StoryLink = { label: string; href: string; external: boolean };

export type CustomerStory = {
  slug: string;
  company: string;
  date: string;
  title: string;
  summary: string;
  /** A spokesperson's words, or a key result when the article has no quote. */
  highlight: { text: string; by?: string };
  link: StoryLink;
  image: typeof kccImage;
  imageAlt: string;
};

export const customerStoriesPage = {
  href: "/trading-efficiency/customer-stories",
  meta: {
    title: "Customer stories",
    description:
      "Trading efficiency in practice: experiences and reflections from across the Klaveness Group, from shared voyage savings to smarter positioning and pool earnings.",
  },
  hero: {
    eyebrow: "Customer stories",
    statement: [
      { text: "Trading efficiency " },
      { text: "in practice", strong: true },
    ] satisfies RichLine,
    image: heroStories,
  },
  intro: {
    eyebrow: "Across the Klaveness Group",
    statement:
      "Experiences and reflections from our businesses on what trading efficiency looks like when owners, charterers and operators work together.",
  },
  stories: [
    {
      slug: "kcc-louis-dreyfus-company",
      company: "Klaveness Combination Carriers",
      date: "2026-11-19",
      title: "Time charter terms that share the gains of a better voyage",
      summary:
        "KCC and Louis Dreyfus Company tested PACMAN, a framework that measures performance across the whole voyage and shares the value when a vessel beats its agreed benchmark. Hull cleaning, weather routing and fuel focus on board did the rest.",
      highlight: {
        text: "More than 100 tonnes less fuel per voyage: around USD 100,000 saved, and shared between owner and charterer.",
      },
      link: {
        label: "Read the story",
        href: "https://www.combinationcarriers.com/insights-and-news/klaveness-combination-carriers-and-louis-dreyfus-company-test-new-time-charter-terms-to-unlock-and-share-voyage-efficiencies",
        external: true,
      },
      image: kccImage,
      imageAlt: "A red combination carrier under way at sea",
    },
    {
      slug: "mv-penta",
      company: "Klaveness Dry Bulk",
      date: "2026-09-07",
      title: "A cargo swap in Japan that worked for every party",
      summary:
        "When a silo stockout upset a planned two-port discharge, receivers swapped cargoes between vessels. Everyone got their cargo on time, and M/V Penta saved two and a half days of ballast towards dry dock.",
      highlight: {
        text: "It highlighted what is possible when owners and charterers work together at a deeper level.",
        by: "Junji Aratani, Chartering Manager, Klaveness Japan",
      },
      link: {
        label: "Read the story",
        href: "/news/reflections-on-trading-efficiency-after-a-visit-to-mv-penta",
        external: false,
      },
      image: pentaImage,
      imageAlt: "The Klaveness Japan team on the quayside in front of M/V Penta in Mizushima",
    },
    {
      slug: "clinker-shipment",
      company: "Klaveness Dry Bulk",
      date: "2026-09-02",
      title: "Larger vessels for a changing clinker trade",
      summary:
        "Klaveness Dry Bulk carried cement clinker from Vietnam to Ivory Coast on a gearless Panamax. As sourcing shifts and West African ports grow, larger ships can take this trade.",
      highlight: {
        text: "Trading close to the East Coast South America grain markets helps eliminate ballast voyages.",
      },
      link: {
        label: "Read the story",
        href: "/news/klaveness-dry-bulk-completes-milestone-clinker-shipment",
        external: false,
      },
      image: clinkerImage,
      imageAlt: "Deck view of a bulk carrier loading cement clinker from barges in Cam Pha, Vietnam",
    },
    {
      slug: "baumarine-earnings",
      company: "Baumarine by Klaveness",
      date: "2026-07-15",
      title: "Managing earnings across a pool, not voyage by voyage",
      summary:
        "Baumarine runs its vessels as one earnings portfolio, combining scale, shared market insight, positioning and fixed-rate tools. In Q2 2026 the pool beat the P5TC benchmark by about USD 600 a day.",
      highlight: {
        text: "Pooling vessels is only part of the story. We are also pooling access, information, timing and risk discipline.",
        by: "Francisco Gomez, Head of Baumarine",
      },
      link: {
        label: "Read the story",
        href: "/news/baumarine-by-klaveness-evolving-into-an-asset-earnings-manager",
        external: false,
      },
      image: baumarineImage,
      imageAlt: "Francisco Gomez, Head of Baumarine",
    },
  ] satisfies CustomerStory[],
} as const;

export type Insight = {
  source: string;
  date: string;
  title: string;
  summary: string;
  link: StoryLink;
  image: typeof kccImage;
  imageAlt: string;
  /** Show the whole image (the report cover) on a light background rather than cropping it. */
  contain?: boolean;
};

export type MediaItem = {
  outlet: string;
  date: string;
  /** Shown instead of the full date, e.g. a magazine issue month. */
  dateLabel?: string;
  headline: string;
  summary: string;
  /** Who from Klaveness is quoted or interviewed. */
  people: string;
  /** Their portrait, from the Leadership page. */
  person: PersonSlug;
  quote?: string;
  href: string;
  paywalled?: boolean;
};

export const thoughtLeadershipPage = {
  href: "/trading-efficiency/thought-leadership",
  meta: {
    title: "Thought leadership",
    description:
      "Perspectives on trading efficiency from Torvald Klaveness and its businesses: our own research and insights, and where we have made the case in the media.",
  },
  hero: {
    eyebrow: "Thought leadership",
    statement: [
      { text: "Perspectives on " },
      { text: "trading efficiency", strong: true },
    ] satisfies RichLine,
    image: heroThoughtLeadership,
  },
  insights: {
    eyebrow: "Published insights",
    title: "Research and ideas from our people",
    lead: "How trading efficiency shows up in vessel choices, supply chain decisions and the cost of shipping as a whole.",
    items: [
      {
        source: "Torvald Klaveness",
        date: "2026-11-24",
        title: "The cost of trading inefficiency in dry bulk and tanker shipping",
        summary:
          "Our study of around 50 sources of inefficiency quantifies about USD 7bn a year in potentially avoidable costs, seen from the cargo owner’s side.",
        link: { label: "Request the report", href: "/trading-efficiency/report", external: false },
        image: reportCover,
        imageAlt: "Printed copies of the Trading Efficiency Report",
        contain: true,
      },
      {
        source: "Klaveness Digital",
        date: "2026-04-22",
        title: "The missing layer in industrial supply chains: scenario-based decision making",
        summary:
          "Visibility alone doesn’t improve outcomes. The article makes the case for weighing options and trade-offs across the whole chain, and replanning as conditions change.",
        link: {
          label: "Read the article",
          href: "https://www.klavenessdigital.com/news-and-insights/the-missing-layer-in-industrial-supply-chains-scenario-based-decision-making",
          external: true,
        },
        image: scenariosImage,
        imageAlt: "CargoValue on a screen, showing a shipment schedule, map and inventory graph",
      },
      {
        source: "Klaveness Digital",
        date: "2025-07-22",
        title: "5 reasons why poor vessel choices are hitting your P&L harder than you think",
        summary:
          "Described performance, sister-vessel comparisons and charter party terms often leave charterers carrying the cost of the wrong vessel. Better data before fixing changes that.",
        link: {
          label: "Read the article",
          href: "https://www.klavenessdigital.com/news-and-insights/5-reasons-why-poor-vessel-choices-are-hitting-your-pnl-harder-than-you-think",
          external: true,
        },
        image: vesselChoicesImage,
        imageAlt: "Aerial view of many vessels at anchor off the coast",
      },
    ] satisfies Insight[],
  },
  media: {
    eyebrow: "In the media",
    title: "Making the case for trading efficiency",
    lead: "Where Torvald Klaveness and our leaders have raised the cost of trading inefficiency with the wider industry.",
    // Verified coverage only (December 2026). Quotes as published; summaries written for the site.
    items: [
      {
        outlet: "Splash247",
        date: "2026-11-24",
        headline: "Torvald Klaveness puts $7bn price tag on shipping inefficiencies",
        summary:
          "Coverage of our study: transaction costs, underused vessels and poor port coordination top the list of avoidable costs in dry bulk and product tankers.",
        people: "Ernst A. Meyer, President and CEO, Torvald Klaveness",
        person: "ernst-meyer",
        quote: "Every party is acting rationally, but the incentives don’t line up.",
        href: "https://splash247.com/torvald-klaveness-puts-7bn-price-tag-on-shipping-inefficiencies/",
      },
      {
        outlet: "Seatrade Maritime News",
        date: "2026-11-24",
        headline: "Shipping’s silo mentality carries a $20bn price tag",
        summary:
          "Fragmented commercial interests, not technology, keep billions in savings out of reach, with examples from vessel upsizing to arrival times and shared fuel incentives.",
        people: "Ernst A. Meyer, President and CEO, Torvald Klaveness",
        person: "ernst-meyer",
        quote:
          "Trading efficiency is not energy efficiency, it is not port and voyage efficiency, we are not solving one problem at a time, it is systemic efficiency.",
        href: "https://www.seatrade-maritime.com/maritime-transportation/shipping-s-silo-mentality-carries-a-20bn-price-tag",
      },
      {
        outlet: "Maritime Reporter",
        date: "2026-03-01",
        dateLabel: "March 2026",
        headline: "From Experience to Insight: Klaveness Facilitates Shipping’s Digital Move",
        summary:
          "How Klaveness Digital helps supply chain planners start with better data and turn efficiency gains into real value.",
        people: "Ingrid Kylstad, Managing Director, Klaveness Digital",
        person: "ingrid-kylstad",
        quote: "What we build for are the supply chain planners.",
        href: "https://www.maritimemagazines.com/maritime-reporter/202603/klaveness-facilitates-shippings-digital-move/",
      },
      {
        outlet: "TradeWinds",
        date: "2025-08-25",
        headline:
          "Klaveness dry cargo chief: Operators need to act to break ‘evil circle of no one making money’",
        summary:
          "Dry bulk operators should go after the inefficiencies in the market rather than compete on ever thinner margins.",
        people: "Michael Jørgensen, Executive Vice President, Head of Dry Bulk",
        person: "michael-jorgensen",
        href: "https://www.tradewindsnews.com/bulkers/klaveness-dry-cargo-chief-operators-need-to-act-to-break-evil-circle-of-no-one-making-money-/2-1-1860090",
        paywalled: true,
      },
      {
        outlet: "Lloyd’s List",
        date: "2025-07-25",
        headline: "Don’t waste efficient bulkers on lengthy port calls, says operator",
        summary:
          "Fuel-efficient bulkers lose their advantage when they sit through long port stays, so they should be kept trading.",
        people: "Michael Jørgensen, Executive Vice President, Head of Dry Bulk",
        person: "michael-jorgensen",
        href: "https://www.lloydslist.com/LL1154324/Dont-waste-efficient-bulkers-on-lengthy-port-calls-says-operator",
        paywalled: true,
      },
      {
        outlet: "Lloyd’s List",
        date: "2024-06-10",
        headline: "Shipping is stuck in the ’70s on charterparties, says Torvald Klaveness’ chief",
        summary:
          "Charter contracts should reward efficiency, but parties who earn from waiting time and ballast legs have little reason to change them.",
        people: "Ernst A. Meyer, President and CEO, Torvald Klaveness",
        person: "ernst-meyer",
        quote:
          "Too many stakeholders are benefiting from inefficiency, so the interest in having this fixed is not there.",
        href: "https://www.lloydslist.com/LL1149426/Shipping-is-stuck-in-the-70s-on-charterparties-says-Torvald-Klaveness-chief",
        paywalled: true,
      },
      {
        outlet: "Lloyd’s List",
        date: "2022-12-06",
        headline: "Smarter supply chains would cut shipping emissions, says Klaveness chief",
        summary:
          "Cutting emissions takes more effective supply chains and better use of data, not only new fuels and energy measures.",
        people: "Ernst A. Meyer, President and CEO, Torvald Klaveness",
        person: "ernst-meyer",
        quote: "Shipping is at the stage of the desktop computer before laptops came along.",
        href: "https://www.lloydslist.com/LL1143257/Smarter-supply-chains-would-cut-shipping-emissions-says-Klaveness-chief",
        paywalled: true,
      },
    ] satisfies MediaItem[],
  },
} as const;
