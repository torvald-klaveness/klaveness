import Image from "next/image";

import { HeroVideo } from "@/components/home/HeroVideo";
import { home } from "@/content/home";

export function Hero() {
  const { hero } = home;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex h-[100svh] max-h-[64rem] min-h-[36rem] items-end overflow-hidden bg-navy text-white"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src={hero.video.poster}
          alt=""
          fill
          preload
          placeholder="blur"
          sizes="100vw"
          className="object-cover"
        />
        <HeroVideo
          src={hero.video.src}
          portraitSrc={hero.video.portraitSrc}
          className="absolute inset-0 size-full object-cover"
        />
        {/* Navy (#001446) veil at 50% over the video. */}
        <div className="absolute inset-0 bg-navy/50" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(0_20_70/0.45)_100%)]" />
        {/* Extra scrim on phones, where the copy sits over the white superstructure and wake. */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(0deg,rgb(0_12_44/0.55),transparent)] md:hidden" />
      </div>

      {/*
       * Same 12-column grid as the intro below, so the title lines up with its text.
       * Full screen height with a supporting line on the right, so the title isn't
       * left on its own (designer review, December 2026).
       */}
      <div className="container-site grid gap-y-8 pb-[clamp(6rem,14svh,8rem)] md:grid-cols-12 md:items-end md:gap-8 md:pb-[clamp(6rem,16svh,11rem)]">
        <h1
          id="hero-title"
          className="motion-safe-only animate-rise border-l-2 border-orange pl-6 text-[clamp(2.25rem,3.45vw,4.25rem)] leading-[1.06] tracking-[0.01em] uppercase md:col-span-7 md:pl-8"
        >
          {hero.title.map((line) => (
            <span key={line.text} className={`block ${line.strong ? "font-bold" : "font-light"}`}>
              {line.text}
            </span>
          ))}
        </h1>
        <p
          className="motion-safe-only max-w-[26rem] animate-rise text-body font-light text-pretty text-white/90 md:col-span-4 md:col-start-9 md:pb-[0.35em]"
          style={{ animationDelay: "200ms" }}
        >
          {hero.lead}
        </p>
      </div>

      {/* Scroll cue, as on the other pages' heroes. */}
      <a
        href="#who-we-are"
        aria-label="Scroll to content"
        className="group absolute bottom-[clamp(1.5rem,4vw,3.75rem)] left-1/2 -translate-x-1/2 p-3 text-orange"
      >
        <svg
          viewBox="0 0 16 28"
          className="motion-safe-only h-7 w-4 animate-[cue_2.4s_var(--ease-in-out-soft)_infinite] transition-transform group-hover:translate-y-1"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M8 1v25M1.5 19.5 8 26l6.5-6.5" />
        </svg>
      </a>
    </section>
  );
}
