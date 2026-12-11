import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaCard } from "@/components/ui/MediaCard";
import { home } from "@/content/home";

export function Businesses() {
  const { businesses } = home;

  return (
    <section aria-label={businesses.eyebrow} className="pt-12 pb-12 md:pt-16 md:pb-16">
      <div className="container-site">
        <div className="reveal">
          <Eyebrow>{businesses.eyebrow}</Eyebrow>
        </div>

        <CompanyCards />
      </div>
    </section>
  );
}

/** The company cards, shared by the home page and the Companies page. */
export function CompanyCards() {
  const { businesses } = home;

  return (
    <ul className="mt-10 grid gap-14 md:mt-12 md:grid-cols-2 md:gap-x-6 md:gap-y-14 lg:grid-cols-[repeat(3,minmax(0,21rem))] lg:justify-between lg:gap-x-8">
      {businesses.items.map((item, index) => (
        <li
          key={item.name}
          className={`reveal row-span-4 grid grid-rows-subgrid gap-y-0 ${index ? `reveal-delay-${Math.min(index, 2)}` : ""}`}
        >
          <MediaCard
            href={item.href}
            image={item.image}
            imageAlt={item.imageAlt}
            title={item.name}
            tag={item.tag}
            body={item.body}
            cta={item.external ? "Visit website" : "Learn more"}
            external={item.external}
            sizes="(min-width: 1024px) 336px, (min-width: 768px) 46vw, 100vw"
            aligned
          />
        </li>
      ))}
    </ul>
  );
}
