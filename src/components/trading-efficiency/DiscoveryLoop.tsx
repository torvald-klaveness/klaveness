import type { ReactNode } from "react";

/* Line icons in the site's stroke style (24px grid). */
const icons: Record<string, ReactNode> = {
  See: (
    <>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  Try: (
    <>
      <path d="M9 3h6M10 3v6l-5.6 9.6A1.6 1.6 0 0 0 5.8 21h12.4a1.6 1.6 0 0 0 1.4-2.4L14 9V3" />
      <path d="M7.2 15h9.6" />
    </>
  ),
  Learn: (
    <>
      <path d="M9.5 18h5M10.5 21h3" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3Z" />
    </>
  ),
  Build: (
    <>
      <path d="M3.5 20.5h17" />
      <path d="M5.5 20.5v-6h3.5v6M10.25 20.5v-10h3.5v10M15 20.5V6.5h3.5v14" />
    </>
  ),
};

/**
 * Our way of working as a loop: four steps joined by arrows, with a dashed arc
 * from the last step back to the first. Connectors show from lg up, where the
 * steps sit on one row; below that the steps simply stack.
 */
export function DiscoveryLoop({
  steps,
}: {
  steps: readonly { label: string; text: string }[];
}) {
  return (
    <div className="relative lg:pt-[3.25rem]">
      {/* Return arc: from step 4 back over the top to step 1. */}
      <svg
        aria-hidden
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-0 hidden h-[3.25rem] w-full lg:block"
      >
        <path
          d="M87.5 10 V5 Q87.5 1 83.5 1 H16.5 Q12.5 1 12.5 5 V10"
          fill="none"
          stroke="var(--color-orange)"
          strokeWidth="1.25"
          strokeDasharray="4 5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {/* Arrowhead where the arc comes back down onto step 1. */}
      <svg
        aria-hidden
        viewBox="0 0 12 8"
        className="absolute top-[3.25rem] left-[12.5%] hidden h-2 w-3 -translate-x-1/2 -translate-y-full text-orange lg:block"
      >
        <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <ol className="grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li
            key={step.label}
            className={`reveal ${i ? `reveal-delay-${Math.min(i, 2)}` : ""} relative flex flex-col items-center px-[clamp(0.75rem,1.4vw,1.5rem)] text-center`}
          >
            <span className="relative z-10 grid size-[4.5rem] place-items-center rounded-full border border-navy bg-white text-navy">
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="size-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {icons[step.label]}
              </svg>
            </span>

            {/* Arrow on to the next step. */}
            {i < steps.length - 1 ? (
              <span
                aria-hidden
                className="absolute top-[2.25rem] right-[calc(-50%+2.75rem)] left-[calc(50%+2.75rem)] hidden h-px bg-orange lg:block"
              >
                <svg
                  viewBox="0 0 8 12"
                  className="absolute top-1/2 -right-px h-3 w-2 -translate-y-1/2 text-orange"
                >
                  <path d="M1.5 1 6.5 6 1.5 11" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            ) : null}

            <span className="mt-[clamp(1rem,1.6vw,1.5rem)] text-eyebrow font-medium text-orange-ink uppercase">
              {String(i + 1).padStart(2, "0")} {step.label}
            </span>
            <p className="mt-2 text-body font-light text-pretty text-copy">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
