import type { Metadata } from "next";
import { Suspense } from "react";

import { TitleBand } from "@/components/layout/TitleBand";
import { MediaContacts } from "@/components/news/MediaContacts";
import { NewsSubscribe } from "@/components/news/NewsSubscribe";
import { Newsroom, NewsroomGrid } from "@/components/news/Newsroom";
import { getNewsArticles, getNewsCategories, toNewsCard } from "@/lib/news/articles";
import { NEWS_PAGE_SIZE } from "@/lib/news/shared";
import { sharedOpenGraph } from "@/lib/metadata";

// Articles come from the content repo; see src/lib/news/config.ts.
export const revalidate = 900;

const description = "Stories, announcements and insights from across the Group.";

export const metadata: Metadata = {
  title: "Newsroom",
  description,
  alternates: { canonical: "/news" },
  openGraph: {
    ...sharedOpenGraph,
    title: "Newsroom",
    description,
    url: "/news",
  },
};

export default async function NewsPage() {
  const articles = await getNewsArticles();
  const cards = articles.map(toNewsCard);
  const categories = getNewsCategories(articles);

  return (
    <>
      <TitleBand
        eyebrow="News"
        title="Newsroom"
        description={description}
        breadcrumb={[{ label: "News" }]}
      />

      <section
        aria-label="Articles"
        className="pt-[clamp(3rem,5vw,6rem)] pb-[clamp(5rem,8vw,9rem)]"
      >
        <div className="container-site">
          <Suspense
            fallback={
              <NewsroomGrid
                articles={cards.slice(0, NEWS_PAGE_SIZE)}
                total={cards.length}
                categories={categories}
                active={null}
              />
            }
          >
            <Newsroom articles={cards} categories={categories} />
          </Suspense>
        </div>
      </section>

      <NewsSubscribe />

      <div className="pt-[clamp(3.5rem,6vw,7rem)]">
        <MediaContacts />
      </div>
    </>
  );
}
