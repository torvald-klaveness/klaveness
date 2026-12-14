import heroImage from "@/assets/images/home/hero-ocean.webp";
import type { RichLine } from "@/content/types";

/** The Companies overview page. The intro text is a draft, to be edited. */
export const companiesOverviewPage = {
  meta: {
    title: "Companies",
    description:
      "Torvald Klaveness develops and invests in businesses working to improve the nature of shipping: industrial companies, an investment company and a joint venture.",
  },
  hero: {
    eyebrow: "Companies",
    statement: [
      { text: "Businesses working to " },
      { text: "improve the nature of shipping", strong: true },
    ] satisfies RichLine,
    image: heroImage,
  },
  intro: {
    eyebrow: "Our companies",
    statement:
      "Torvald Klaveness develops and invests in businesses that bring new ideas to how cargo is traded and transported by sea.",
    paragraphs: [
      "Placeholder text: our companies operate in different parts of the maritime value chain, from vessels and freight solutions to digital services and investments. Each business has its own management and identity, supported by the Group through active ownership.",
      "Placeholder text: explore the companies below to learn more about what they do and how they contribute to our shared vision.",
    ],
  },
} as const;
