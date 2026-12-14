import type { Metadata } from "next";
import Image from "next/image";

import heroImage from "@/assets/images/trading-efficiency/explained-hero.webp";
import reportCover from "@/assets/images/trading-efficiency/report/report-cover.webp";
import { PageHero } from "@/components/layout/PageHero";
import { Paragraphs, SectionIntro, sectionY } from "@/components/sustainability/blocks";
import { Ic } from "@/components/trading-efficiency/ExplainerIcon";
import type { ExplainerIcon } from "@/content/trading-efficiency-explained-icons";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/Eyebrow";

import "./explained.css";

export const metadata: Metadata = {
  title: "Trading Efficiency Explained",
  // Hidden from search engines: noindex, and not listed in the sitemap or navigation.
  robots: { index: false, follow: false },
};

/*
 * A definition page only: what trading efficiency is, in four still sections
 * (no scroll-driven animation: every message reads at a glance), then a call
 * to action for the report.
 * Why it matters, the scale and Klaveness' approach live on /trading-efficiency.
 * Wording follows the report "The cost of trading inefficiency in dry bulk and
 * tanker shipping" (Torvald Klaveness, November 2026).
 */

/** Section opening in the site's one pattern: label, serif title, then a short lead. */
function Heading({
  id,
  eyebrow,
  title,
  lead,
  className = "max-w-[52rem]",
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead: string;
  className?: string;
}) {
  return (
    <div className={`reveal ${className}`}>
      <SectionIntro id={id} eyebrow={eyebrow} title={title} />
      <Paragraphs items={[lead]} className="mt-[clamp(1.25rem,2vw,2.25rem)]" />
    </div>
  );
}

/** Points on a ring around (120, 60), at the given angles in degrees (0 = right). */
const onRing = (r: number, angles: number[]) =>
  angles.map((deg) => [
    120 + r * Math.cos((deg * Math.PI) / 180),
    60 + r * Math.sin((deg * Math.PI) / 180),
  ]);

/** Rings from the ship outwards: the vessel, its voyage between two ports, the trade around it. */
const rings = [
  { r: 20, dots: [] as number[][] },
  { r: 38, dots: onRing(38, [180, 0]) },
  { r: 56, dots: onRing(56, [-90, 0, 50, 130, 180]) },
];

/**
 * "Zoom out": the same three rings in every card, around that level's icon (ship, port, system), each
 * card highlighting its own ring in orange; the other rings stay a quiet grey so
 * the focus area stands out.
 */
function LevelArt({ level, icon }: { level: number; icon: ExplainerIcon }) {
  return (
    <div className="te-rings" aria-hidden>
      <svg viewBox="0 0 240 120" className="te-art">
        {rings.map((ring, i) => (
          <g key={ring.r} className={i === level ? "te-art-on" : "te-art-faint"}>
            <circle cx="120" cy="60" r={ring.r} />
            {i === level
              ? ring.dots.map(([cx, cy]) => (
                  <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.5" className="te-art-dot" />
                ))
              : null}
          </g>
        ))}
      </svg>
      <Ic n={icon} className="te-rings-ship" sizes="64px" />
    </div>
  );
}

const levels = [
  {
    title: "Vessel efficiency",
    icon: "ship",
    text: "How efficiently one ship uses energy.",
    focus: "Fuel used for the transport work done per individual voyage",
  },
  {
    title: "Port and voyage efficiency",
    icon: "port",
    text: "How efficiently a voyage or port call uses time and energy.",
    focus: "Sailing and waiting time, fuel and voyage costs",
  },
  {
    title: "Trading efficiency",
    icon: "operational-excellence",
    text: "How decisions across companies affect the total cost of moving cargo.",
    focus: "Vessel use, contracts, coordination and inventory costs",
  },
] as const;

const journey = [
  { title: "Cargo need", sub: "What must move" },
  { title: "Trade", sub: "How it is contracted" },
  { title: "Voyage", sub: "How it is transported" },
  { title: "Arrival", sub: "When it reaches port" },
  { title: "Delivery", sub: "When value is realized" },
] as const;

const approaches = [
  {
    title: "Local optimization",
    text: "Each participant pulls toward an individual objective, in its own direction.",
  },
  {
    title: "System optimization",
    text: "Seen as one system, the same decisions would be coordinated around the total cost of moving the cargo.",
  },
] as const;

const leaks = [
  {
    title: "Ships race to wait",
    text: "Vessels speed up to arrive early, then wait at anchor for a berth or for cargo.",
  },
  {
    title: "Unused capacity",
    text: "Vessels do not always load to their full capacity, so more voyages are needed.",
  },
  {
    title: "Buffers grow",
    text: "Extra slack in loading windows and extra stock ashore cover for unreliable shipping.",
  },
  {
    title: "Incentives pull apart",
    text: "The party able to act is often not the one that benefits.",
  },
] as const;

const num = (i: number) => String(i + 1).padStart(2, "0");
const delay = (i: number) => (i ? `reveal-delay-${Math.min(i, 2)}` : "");

export default function TradingEfficiencyExplainedPage() {
  return (
    <>
      <PageHero
        eyebrow="Trading efficiency explained"
        statement={[
          { text: "What is " },
          { text: "trading efficiency", strong: true },
          { text: "?" },
        ]}
        image={heroImage}
        nextId="te-definition"
        quality={90}
      />

      <div id="te-story">
        {/* 1 The definition */}
        <section
          id="te-definition"
          aria-labelledby="te-definition-title"
          className={`scroll-mt-16 ${sectionY} pt-[clamp(3rem,5.5vw,6.5rem)]`}
        >
          <div className="container-site">
            <Heading
              id="te-definition-title"
              eyebrow="The definition"
              title="Looking beyond the single ship or voyage."
              lead="Trading efficiency is about how decisions across companies affect the total cost of moving cargo by sea. Here, “trading” means moving goods by sea between markets."
              className="max-w-[62rem]"
            />
            <ol className="te-flow">
              {levels.map((l, i) => (
                <li
                  key={l.title}
                  className={[
                    "te-flow-step reveal",
                    delay(i),
                    i === levels.length - 1 && "is-final",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <span className="num">{num(i)}</span>
                  <LevelArt level={i} icon={l.icon} />
                  <strong>{l.title}</strong>
                  <span className="sub">{l.text}</span>
                  <span className="focus">
                    <em>Typical focus</em>
                    {l.focus}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 2 One shipment, many decisions: five numbered steps on one line */}
        <section id="te-journey" aria-labelledby="te-journey-title" className={sectionY}>
          <div className="container-site">
            <Heading
              id="te-journey-title"
              eyebrow="A connected journey"
              title="One shipment. Many decisions."
              lead="A shipment moves through a chain of commercial, operational and delivery decisions, each taken by a different party. Each handover affects what happens next."
            />
            <ol className="mt-[clamp(2.5rem,4.4vw,5rem)] grid gap-x-[clamp(1rem,2vw,2.5rem)] gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
              {journey.map((step, i) => (
                <li
                  key={step.title}
                  className={`reveal ${delay(i)} border-t-2 pt-[clamp(1rem,1.6vw,1.75rem)] ${
                    i === journey.length - 1 ? "border-orange" : "border-copy"
                  }`}
                >
                  <span className="text-eyebrow font-medium text-orange-ink">{num(i)}</span>
                  <strong className="mt-[clamp(0.5rem,0.9vw,1rem)] block text-label font-bold text-copy">
                    {step.title}
                  </strong>
                  <span className="mt-1 block text-body-sm font-light text-copy">{step.sub}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3 Local vs system: the two views side by side */}
        <section id="te-problem" aria-labelledby="te-problem-title" className={sectionY}>
          <div className="container-site">
            <Heading
              id="te-problem-title"
              eyebrow="Why it is about the system"
              title="Individually sensible. Collectively inefficient."
              lead="The same participants can create very different outcomes depending on whether decisions are optimized in isolation or across the wider system."
            />
            <ul className="mt-[clamp(2.5rem,4.4vw,5rem)] grid gap-[clamp(1rem,2vw,2.5rem)] md:grid-cols-2">
              {approaches.map((a, i) => (
                <li
                  key={a.title}
                  className={`reveal ${delay(i)} rounded-media p-[clamp(1.5rem,2.6vw,3rem)] ${
                    i ? "bg-navy text-white" : "bg-panel text-copy"
                  }`}
                >
                  <h3 className="heading-display text-[clamp(1.5rem,2.2vw,2.5rem)]">{a.title}</h3>
                  <p
                    className={`mt-[clamp(0.75rem,1.2vw,1.25rem)] text-body font-light text-pretty ${
                      i ? "text-white/85" : ""
                    }`}
                  >
                    {a.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4 What it looks like: each loss and its explanation on one row */}
        <section id="te-leaks" aria-labelledby="te-leaks-title" className={sectionY}>
          <div className="container-site">
            <Heading
              id="te-leaks-title"
              eyebrow="What it looks like"
              title="Local optimization creates system inefficiencies."
              lead="Each party makes sensible choices for its own part of the chain. Between the handovers, time, money and emissions are lost."
            />
            <dl className="mt-[clamp(2.5rem,4.4vw,5rem)] border-b border-grey-50/70">
              {leaks.map((l, i) => (
                <div
                  key={l.title}
                  className="reveal grid gap-x-[5.3%] gap-y-2 border-t border-grey-50/70 py-[clamp(1.25rem,2.2vw,2.5rem)] md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-baseline"
                >
                  <dt className="flex items-baseline gap-[clamp(1rem,1.6vw,1.75rem)]">
                    <span className="text-eyebrow font-medium text-orange-ink">{num(i)}</span>
                    <span className="heading-display text-[clamp(1.5rem,2.2vw,2.5rem)] text-copy">
                      {l.title}
                    </span>
                  </dt>
                  <dd className="text-body font-light text-pretty text-copy">{l.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Call to action: the report */}
        <section
          aria-labelledby="te-report-title"
          className={`${sectionY} pb-[clamp(6rem,10vw,12rem)]`}
        >
          <div className="container-site">
            <div className="reveal grid items-center gap-[clamp(2rem,4vw,4rem)] overflow-hidden rounded-media bg-navy px-[clamp(1.5rem,4.5vw,5.5rem)] py-[clamp(2.5rem,5vw,6rem)] text-white md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
              <div>
                <Eyebrow tone="light">The report</Eyebrow>
                <h2
                  id="te-report-title"
                  className="heading-display mt-[clamp(1.5rem,2.6vw,3rem)] text-section text-balance"
                >
                  The cost of trading inefficiency in dry bulk and tanker shipping
                </h2>
                <p className="mt-[clamp(1.25rem,2vw,2.25rem)] max-w-[34rem] text-body font-light text-pretty text-white/85">
                  Our study quantifies around USD 7bn a year in potentially avoidable costs across
                  dry bulk and product tanker shipping, and where they come from.
                </p>
                <div className="mt-[clamp(1.75rem,3vw,3rem)] flex flex-wrap gap-x-10 gap-y-4">
                  <ArrowLink href="/trading-efficiency/report" variant="light">
                    Request the report
                  </ArrowLink>
                  <ArrowLink href="/trading-efficiency" variant="light">
                    Trading efficiency at Klaveness
                  </ArrowLink>
                </div>
              </div>
              <Image
                src={reportCover}
                alt=""
                sizes="(min-width: 768px) 40vw, 100vw"
                className="mx-auto h-auto w-full max-w-[30rem]"
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
