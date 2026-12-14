import Image from "next/image";

import reportCover from "@/assets/images/trading-efficiency/report/report-cover.webp";
import { sectionY } from "@/components/sustainability/blocks";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * The report panel shown near the end of every Trading Efficiency page (not on
 * the report page itself), just before the section's navigation box. Light
 * grey, so it doesn't stack with the navy navigation box.
 */
export function ReportCta() {
  return (
    <section aria-labelledby="report-cta-title" className={sectionY}>
      <div className="container-site">
        <div className="reveal grid items-center gap-[clamp(2rem,4vw,4rem)] overflow-hidden rounded-media bg-panel px-[clamp(1.5rem,4.5vw,5.5rem)] py-[clamp(2.5rem,5vw,6rem)] text-copy md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <Eyebrow>The report</Eyebrow>
            <h2
              id="report-cta-title"
              className="heading-display mt-[clamp(1.5rem,2.6vw,3rem)] text-section text-balance"
            >
              The cost of trading inefficiency in dry bulk and tanker shipping
            </h2>
            <p className="mt-[clamp(1.25rem,2vw,2.25rem)] max-w-[34rem] text-body font-light text-pretty">
              Our study quantifies around USD 7bn a year in potentially avoidable costs across dry
              bulk and product tanker shipping, and where they come from.
            </p>
            <ArrowLink href="/trading-efficiency/report" className="mt-[clamp(1.75rem,3vw,3rem)]">
              Request the report
            </ArrowLink>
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
  );
}
