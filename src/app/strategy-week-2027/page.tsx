import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";

import heroImage from "@/assets/images/home/world-at-night.webp";
import haleyImage from "@/assets/images/strategy-week/haley-zerwas-kerek.webp";
import { Logo } from "@/components/brand/Logo";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { people } from "@/content/leadership";

/*
 * Standalone landing page for Strategy Week 2027. It is not part of the public site:
 * no header, footer, navigation, sitemap entry or search indexing. It is shared by link only.
 */
export const metadata: Metadata = {
  title: "Strategy Week 2027",
  description: "Schedule and practical information for Torvald Klaveness Strategy Week 2027.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: null },
  openGraph: { title: "Strategy Week 2027", images: [] },
};

type Presenter = { name: string; role: string; image: StaticImageData };

const person = (slug: keyof typeof people): Presenter => {
  const p = people[slug];
  return { name: p.name, role: p.role, image: p.image };
};

type Day = {
  weekday: string;
  date: string;
  title: string;
  presenter: Presenter;
};

const days: Day[] = [
  {
    weekday: "Monday",
    date: "11 January",
    title: "Torvald Klaveness Group Strategy",
    presenter: person("ernst-meyer"),
  },
  {
    weekday: "Tuesday",
    date: "12 January",
    title: "Klaveness Combination Carriers Strategy",
    presenter: person("engebret-dahm"),
  },
  {
    weekday: "Wednesday",
    date: "13 January",
    title: "Klaveness Digital Strategy",
    presenter: person("ingrid-kylstad"),
  },
  {
    weekday: "Thursday",
    date: "14 January",
    title: "Klaveness Dry Bulk Strategy",
    presenter: person("michael-jorgensen"),
  },
];

function Portrait({ presenter, className = "" }: { presenter: Presenter; className?: string }) {
  return (
    <span
      className={`relative block aspect-[4/5] overflow-hidden rounded-media bg-mist ${className}`}
    >
      <Image
        src={presenter.image}
        alt={presenter.name}
        fill
        placeholder="blur"
        sizes="(min-width: 1024px) 22vw, (min-width: 640px) 40vw, 80vw"
        className="object-cover object-[50%_20%]"
      />
    </span>
  );
}

function Name({ presenter, light = false }: { presenter: Presenter; light?: boolean }) {
  return (
    <span className="block">
      <span className={`block text-body font-semibold ${light ? "text-white" : "text-navy"}`}>
        {presenter.name}
      </span>
      <span className={`block text-body-sm ${light ? "text-white/75" : "text-ink-soft"}`}>
        {presenter.role}
      </span>
    </span>
  );
}

export default function StrategyWeek2027Page() {
  const ernst = person("ernst-meyer");
  const nadia = person("nadia-naess");
  const fabian = person("fabian-flaaten");
  // Fabian moderates; Henrik and Nadia are not on the panel.
  const panelSlugs: (keyof typeof people)[] = [
    "ernst-meyer",
    "trine-hellum",
    "engebret-dahm",
    "ingrid-kylstad",
    "michael-jorgensen",
  ];
  const haley: Presenter = {
    name: "Haley Kerek",
    role: "Head of Corporate Communications",
    image: haleyImage,
  };
  const panel = panelSlugs.map(person);

  return (
    <main id="main" className="flex-1">
      {/* Hero */}
      <section
        aria-labelledby="page-title"
        className="relative isolate flex min-h-[40rem] flex-col overflow-hidden bg-navy text-white md:h-[92svh] md:max-h-[64rem] md:min-h-[46rem]"
      >
        <div aria-hidden className="absolute inset-0 -z-10">
          <Image
            src={heroImage}
            alt=""
            fill
            preload
            placeholder="blur"
            sizes="100vw"
            className="motion-safe-only animate-hero-zoom object-cover object-[50%_35%]"
          />
          <div className="absolute inset-0 bg-navy/25" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(0_20_70/0.9),rgb(0_20_70/0.5)_60%,transparent)]" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,rgb(0_20_70/0.85),transparent)]" />
        </div>

        <div className="container-site flex flex-1 flex-col pt-[clamp(2rem,4vw,4rem)] pb-[clamp(1.5rem,3vw,3.5rem)]">
          <Logo
            variant="stacked"
            title="Torvald Klaveness"
            className="h-auto w-[clamp(8.125rem,9vw,10.84rem)] self-start text-white"
          />

          <div className="flex flex-1 flex-col justify-center py-10">
            <p
              className="motion-safe-only flex w-[clamp(9.5rem,16.85vw,18.72rem)] animate-rise items-center gap-4 text-label font-semibold whitespace-nowrap text-orange uppercase"
              style={{ animationDelay: "80ms" }}
            >
              <span aria-hidden className="h-px min-w-4 flex-1 bg-orange" />
              11–15 January 2027
            </p>
            <h1
              id="page-title"
              className="motion-safe-only mt-[clamp(0.75rem,1.5vw,1.75rem)] animate-rise leading-[0.95] tracking-tight"
              style={{ animationDelay: "160ms" }}
            >
              <span className="block w-fit text-[clamp(1.75rem,3.6vw,4rem)] font-light">
                Welcome to
              </span>
              <span className="mt-2 block text-[clamp(2.75rem,7.5vw,8.5rem)] font-bold">
                Strategy Week <span className="text-orange">2027</span>
              </span>
            </h1>
          </div>

          <div className="motion-safe-only animate-rise" style={{ animationDelay: "320ms" }}>
            <a
              href="#schedule"
              className="inline-flex items-center gap-3 text-body-sm font-semibold text-white underline decoration-orange decoration-2 underline-offset-8"
            >
              See the schedule
              <span aria-hidden className="text-orange">
                ↓
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="container-site py-[clamp(3.5rem,6vw,7rem)]">
        <div className="grid gap-[clamp(2rem,4vw,5rem)] md:grid-cols-12">
          <div className="md:col-span-7">
            <Eyebrow as="h2">Welcome</Eyebrow>
            <div className="mt-[clamp(1rem,1.5vw,1.75rem)] max-w-[44rem] space-y-5 text-body font-light text-copy">
              <p>
                This week, we come together to reflect on 2026, build on our strategic direction,
                and set our priorities for 2027.
              </p>
              <p>
                We’ve made important progress over the past year and established a clear direction
                for the Group. Now it’s about taking the next steps, identifying opportunities, and
                making sure our ambitions translate into action.
              </p>
              <p>
                Strategy Week is an opportunity to bring together different perspectives, challenge
                ideas, and shape what comes next.
              </p>
              <p>We look forward to your contributions during Strategy Week 2027!</p>
            </div>
          </div>

          <aside className="md:col-span-5">
            <div className="rounded-media bg-panel p-[clamp(1.5rem,2.5vw,3rem)]">
              <Eyebrow as="h2">Practical information</Eyebrow>
              <dl className="mt-6 space-y-6 text-body-sm">
                <div>
                  <dt className="font-semibold text-navy">When</dt>
                  <dd className="mt-1 text-copy">
                    Monday 11 to Friday 15 January 2027, 09:00–10:00 CET each day
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-navy">Where</dt>
                  <dd className="mt-1 text-copy">
                    All sessions are held on Microsoft Teams. Monday to Thursday are live from
                    KlavAir; Friday is live from Storsalen in Oslo HQ.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-navy">Questions</dt>
                  <dd className="mt-1 text-copy">
                    Send any questions ahead of the day to{" "}
                    <a
                      href="mailto:communications@klaveness.com"
                      className="font-medium text-blue-dark underline decoration-orange underline-offset-4 hover:text-navy"
                    >
                      communications@klaveness.com
                    </a>
                    .
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      {/* Schedule */}
      <section
        id="schedule"
        aria-labelledby="schedule-title"
        className="scroll-mt-6 bg-mist py-[clamp(3.5rem,6vw,7rem)]"
      >
        <div className="container-site">
          <Eyebrow as="h2" id="schedule-title">
            Schedule
          </Eyebrow>
          <p className="heading-display mt-[clamp(1rem,1.5vw,1.75rem)] text-section text-navy">
            Monday to Thursday
          </p>
          <p className="mt-3 max-w-[44rem] text-body font-light text-copy">09:00–10:00 CET</p>

          <ul className="mt-[clamp(1.5rem,2.5vw,3rem)] grid gap-[clamp(1rem,1.5vw,2rem)] sm:grid-cols-2 lg:grid-cols-4">
            {days.map((day) => (
              <li
                key={day.weekday}
                className="flex flex-col rounded-media bg-white p-[clamp(1rem,1.4vw,1.75rem)] shadow-[0_1px_0_var(--color-line)]"
              >
                <Portrait presenter={day.presenter} />
                <p className="mt-5 text-eyebrow font-semibold text-blue-dark uppercase">
                  {day.weekday} · {day.date}
                </p>
                <p className="mt-1 text-body-sm text-ink-muted">09:00–10:00 CET</p>
                <h3 className="heading-display mt-3 text-label font-bold text-navy">{day.title}</h3>
                <p className="mt-3 flex items-center gap-2 text-body-sm text-copy">
                  <span className="relative size-8 shrink-0 overflow-hidden rounded-full">
                    <Image src={haleyImage} alt="" fill sizes="32px" className="object-cover" />
                  </span>
                  Q&amp;A in KlavAir with Haley
                </p>
                <div className="mt-auto pt-5">
                  <Name presenter={day.presenter} />
                </div>
              </li>
            ))}
          </ul>

          {/* Friday */}
          <p className="heading-display mt-[clamp(3rem,5vw,6rem)] text-section text-navy">Friday</p>
          <p className="mt-3 max-w-[44rem] text-body font-light text-copy">
            09:00–10:00 CET, live from Storsalen in Oslo HQ.
          </p>

          <div className="mt-[clamp(1rem,1.5vw,2rem)] grid gap-[clamp(1rem,1.5vw,2rem)] md:grid-cols-2">
            <article className="overflow-hidden rounded-media bg-navy p-[clamp(1rem,1.4vw,1.75rem)] text-white md:col-span-2">
              <div className="grid gap-[clamp(1.25rem,2vw,2.5rem)] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                <div>
                  <p className="text-eyebrow font-semibold text-orange uppercase">Part 1</p>
                  <p className="heading-display mt-2 text-label font-bold whitespace-nowrap">
                    09:00–09:20
                  </p>
                  <p className="text-body-sm text-white/75">CET</p>
                  <h3 className="heading-display mt-6 text-label font-bold">Klaveness Finans</h3>
                  <p className="mt-2 text-body-sm font-light">Fireside chat with Nadia and Ernst</p>
                </div>
                <div className="grid max-w-md grid-cols-2 gap-3">
                  {[nadia, ernst].map((m) => (
                    <div key={m.name}>
                      <Portrait presenter={m} />
                      <div className="mt-3">
                        <Name presenter={m} light />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            <article className="overflow-hidden rounded-media bg-navy p-[clamp(1rem,1.4vw,1.75rem)] text-white md:col-span-2">
              <div className="grid gap-[clamp(1.5rem,3vw,4rem)] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                <div>
                  <p className="text-eyebrow font-semibold text-orange uppercase">Part 2</p>
                  <p className="heading-display mt-2 text-label font-bold whitespace-nowrap">
                    09:20–09:50
                  </p>
                  <p className="text-body-sm text-white/75">CET</p>
                  <h3 className="heading-display mt-6 text-label font-bold">We are Klaveness</h3>
                  <p className="mt-2 text-body-sm font-light">A panel discussion</p>

                  <div className="mt-[clamp(1.5rem,2.5vw,3rem)] grid max-w-[22rem] grid-cols-2 gap-3">
                    {[
                      { label: "Moderator", presenter: fabian },
                      { label: "Q&A moderator", presenter: haley },
                    ].map(({ label, presenter }) => (
                      <div key={label}>
                        <p className="mb-3 text-eyebrow font-semibold text-orange uppercase">
                          {label}
                        </p>
                        <Portrait presenter={presenter} />
                        <span className="mt-2 block text-body-sm font-semibold">
                          {presenter.name}
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-white/75">
                          {presenter.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:border-l lg:border-white/20 lg:pl-[clamp(1.5rem,3vw,4rem)]">
                  <p className="mb-3 text-eyebrow font-semibold text-orange uppercase">The panel</p>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
                    {panel.map((m) => (
                      <li key={m.name} className="max-w-[11rem]">
                        <Portrait presenter={m} />
                        <span className="mt-2 block text-body-sm font-semibold">{m.name}</span>
                        <span className="block text-[0.8125rem] leading-snug text-white/75">
                          {m.role}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <footer className="bg-navy py-10 text-white">
        <div className="container-site flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Logo variant="stacked" title="Torvald Klaveness" className="h-10 w-auto text-white" />
          <p className="text-body-sm text-white/75">
            Questions?{" "}
            <a
              href="mailto:communications@klaveness.com"
              className="text-white underline decoration-orange underline-offset-4"
            >
              communications@klaveness.com
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
