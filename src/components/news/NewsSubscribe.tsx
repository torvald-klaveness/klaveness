import { HubSpotForm } from "@/components/forms/HubSpotForm";
import { SectionIntro, sectionY, split } from "@/components/sustainability/blocks";

// The same HubSpot form as the Subscribe section on the old klaveness.com Newsroom.
const form = { portalId: "4605420", formId: "d8949f76-abc1-4cb9-840a-a6d9efdd6eff", region: "na1" } as const;
const email = "communications@klaveness.com";

/** Subscribe band under the Newsroom articles; the menu's Newsroom › Subscribe links to #subscribe. */
export function NewsSubscribe() {
  return (
    <section
      id="subscribe"
      aria-labelledby="subscribe-title"
      className={`scroll-mt-16 bg-panel ${sectionY}`}
    >
      <div className={`container-site items-start ${split.textImage}`}>
        <div className="reveal">
          <SectionIntro
            id="subscribe-title"
            eyebrow="Subscribe"
            title="Receive our latest news and press releases"
          />
          <p className="mt-[clamp(1.25rem,2vw,2rem)] max-w-[34rem] text-body font-light text-pretty text-copy">
            Sign up and we’ll email you when Torvald Klaveness and the companies in the Group publish
            news, press releases and insights. You can unsubscribe at any time.
          </p>
        </div>
        <div className="reveal reveal-delay-1 rounded-media bg-white p-[clamp(1.5rem,3vw,3.5rem)]">
          <HubSpotForm
            {...form}
            fallback={
              <p className="text-body font-light text-pretty text-copy">
                The sign-up form couldn’t load. Email{" "}
                <a
                  href={`mailto:${email}?subject=${encodeURIComponent("Subscribe to news")}`}
                  className="text-orange-ink underline decoration-orange/40 underline-offset-4 hover:decoration-orange"
                >
                  {email}
                </a>{" "}
                and we’ll add you to the list.
              </p>
            }
          />
        </div>
      </div>
    </section>
  );
}
