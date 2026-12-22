import heroPoster from "@/assets/images/home/hero-video-poster.webp";
import historyImage from "@/assets/images/home/history.webp";
import kccImage from "@/assets/images/home/klaveness-combination-carriers.webp";
import kdImage from "@/assets/images/home/klaveness-digital.webp";
import kdbImage from "@/assets/images/home/klaveness-dry-bulk.webp";
import placeholderImage from "@/assets/images/home/placeholder.webp";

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
          "Aerial view of the combination carrier MV Ballard at sea, with the Klaveness Combination Carriers logo",
      },
      {
        name: "Klaveness Digital",
        tag: "Industrial company",
        body: "Klaveness Digital (KD) is a wholly owned subsidiary of Torvald Klaveness that develops digital solutions to improve decision-making, reduce risk, and increase efficiency across supply chains and commercial operations.",
        href: "https://www.klavenessdigital.com",
        external: true,
        image: kdImage,
        imageAlt: "Developer working on code at a screen, with the Klaveness Digital logo",
      },
      {
        name: "Klaveness Dry Bulk",
        tag: "Industrial company",
        body: "Klaveness Dry Bulk (KDB), 75% owned by Torvald Klaveness, is a leading dry bulk operator and manager of the world’s largest Panamax pool, helping customers optimize performance through innovative freight solutions, strategic partnerships, and digital tools.",
        href: "/companies/klaveness-dry-bulk",
        external: false,
        image: kdbImage,
        imageAlt:
          "Aerial view of bulk carriers moored at a terminal, with the Klaveness Dry Bulk logo",
      },
      {
        name: "Klaveness Finans",
        tag: "Investment company",
        body: "At Klaveness Finans, we combine a diversified investment portfolio with deep knowledge of shipping and related markets. Our experience and established industry relationships help us identify opportunities where we believe we can create value.",
        href: "/about/klaveness-finans",
        external: false,
        image: placeholderImage,
        imageAlt: "Placeholder image for Klaveness Finans",
      },
      {
        name: "Barklav",
        tag: "Joint Venture",
        // Dummy text and image until the real material is ready.
        body: "Placeholder text for Barklav. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        href: "https://barklav.ro/",
        external: true,
        image: placeholderImage,
        imageAlt: "Placeholder image for Barklav",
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
    title: "Five offices. One maritime group.",
  },

  news: {
    eyebrow: "Latest news",
    link: { label: "All news", href: "/news" },
  },
} as const;
