import heroPoster from "@/assets/images/home/hero-video-poster.webp";
import historyImage from "@/assets/images/home/history.webp";
import kccImage from "@/assets/images/home/klaveness-combination-carriers.webp";
import kdImage from "@/assets/images/home/klaveness-digital.webp";
import barklavImage from "@/assets/images/home/barklav.webp";
import finansImage from "@/assets/images/companies/klaveness-finance/hero.webp";
import kdbImage from "@/assets/images/home/klaveness-dry-bulk.webp";

export const home = {
  hero: {
    // Background video: animated globe with trade routes (story-2026-11-12), cut to
    // its last 14 seconds (from 0:16) so the loop starts there. Files in public/videos.
    video: {
      src: "/videos/home-hero.mp4",
      // Centre crop for phones, where the hero is portrait.
      portraitSrc: "/videos/home-hero-portrait.mp4",
      // First frame, shown while the video loads and instead of it for reduced motion.
      poster: heroPoster,
    },
    // Rendered as three lines; `strong` lines are set in bold.
    title: [
      { text: "Improving", strong: true },
      { text: "the nature of", strong: false },
      { text: "Shipping", strong: true },
    ],
    // Supporting line on the right of the title (designer review: balance the hero).
    lead: "A pioneering shipping group that develops and invests in businesses working to improve the nature of shipping.",
  },

  // Client's revised homepage text (October 2026).
  intro: {
    eyebrow: "Who we are",
    title: "For 80 years, Torvald Klaveness has challenged the status quo.",
    // Under the heading, left column.
    story: [
      "Shipping has been our business since 1946, and we’ve never stopped asking how it could be better. Today we continue to explore new ways to make global seaborne trade more efficient.",
      "Better for our customers, and better for the world they ship in.",
    ],
    link: { label: "About us", href: "/about/about-us" },
  },

  // Entry points (client: "News, Trading Efficiency, Sustainability").
  entryPoints: [
    { icon: "news", title: "News", href: "/news" },
    { icon: "chart", title: "Trading Efficiency", href: "/trading-efficiency" },
    { icon: "briefcase", title: "Our People", href: "/careers/meet-our-people" },
  ],

  businesses: {
    eyebrow: "Our companies",
    items: [
      {
        name: "Klaveness Combination Carriers",
        tag: "Industrial company",
        body: "Klaveness Combination Carriers (KCC) is an Oslo Stock Exchange-listed company in which Torvald Klaveness is the main shareholder, operating a fleet of combination carriers designed to reduce ballast voyages and lower emissions.",
        href: "https://www.combinationcarriers.com",
        external: true,
        image: kccImage,
        imageAlt:
          "Aerial view of a Klaveness Combination Carriers vessel at sea",
      },
      {
        name: "Klaveness Digital",
        tag: "Industrial company",
        body: "Klaveness Digital (KD) is a wholly owned subsidiary of Torvald Klaveness that develops digital solutions to improve decision-making, reduce risk, and increase efficiency across supply chains and commercial operations.",
        href: "https://www.klavenessdigital.com",
        external: true,
        image: kdImage,
        imageAlt: "A Klaveness Digital colleague at her desk, working on screens with a world map",
      },
      {
        name: "Klaveness Dry Bulk",
        tag: "Industrial company",
        body: "Klaveness Dry Bulk (KDB), 75% owned by Torvald Klaveness, is a leading dry bulk operator and manager of the world’s largest Panamax pool, helping customers optimize performance through innovative freight solutions, strategic partnerships, and digital tools.",
        href: "/companies/klaveness-dry-bulk",
        external: false,
        image: kdbImage,
        imageAlt:
          "Aerial view of bulk carriers moored at a terminal",
      },
      {
        name: "Klaveness Finans",
        tag: "Investment company",
        body: "Klaveness Finans manages a diversified investment portfolio, combining financial expertise with deep knowledge of shipping and related markets to create long-term value.",
        href: "/companies/klaveness-finans",
        external: false,
        image: finansImage,
        imageAlt: "Abstract chart of market data with rising and falling lines",
      },
      {
        name: "Barklav",
        tag: "Joint venture",
        body: "Barklav is a joint venture between Torvald Klaveness and Wilhelmsen Ship Management, providing crew management and recruitment services to the shipping and offshore industries.",
        href: "https://barklav.ro/",
        external: true,
        image: barklavImage,
        imageAlt: "Seafarers in orange coveralls and hard hats smiling together in a ship’s engine room",
      },
    ],
  },

  history: {
    eyebrow: "Our history",
    title: "80 years of innovation",
    body: "Since 1946, Klaveness has introduced new vessel concepts, business models, and technologies that have helped move the industry forward. Explore the milestones, people, and ideas behind our journey.",
    link: { label: "Discover our history", href: "/about/about-us#history" },
    image: historyImage,
    imageAlt:
      "Archive photograph of founder Torvald Klaveness in a captain’s cap on board a sailing boat",
  },

  presence: {
    eyebrow: "Global presence",
    title: "Five offices. One shipping group.",
  },

  news: {
    eyebrow: "Latest news",
    link: { label: "All news", href: "/news" },
  },
} as const;
