import { notFound } from "next/navigation";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { CoverArt } from "@/components/CoverArt";
import { ShareButton } from "@/components/ShareButton";
import { formatDate, formatReadingTime, formatScore } from "@/lib/format";
import { ARTICLES, getArticle, getRelatedArticles } from "@/src/data/articles";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) {
    return { title: "Artikeln saknas" };
  }
  return {
    title: article.title,
    description: article.dek,
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = getRelatedArticles(article);

  return (
    <article>
      <div className="border-b border-white/10">
        <CoverArt
          cover={article.cover}
          title={article.game ?? article.category}
          className="h-56 w-full sm:h-80"
        />
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#ff4d3a]">{article.category}</p>
          <h1 className="mt-3 font-display text-4xl leading-none text-white sm:text-6xl">{article.title}</h1>
          <p className="mt-5 text-lg leading-8 text-white/80">{article.dek}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-white/55">
            <span>{article.author}</span>
            <span>{formatDate(article.publishedAt)}</span>
            <span>{formatReadingTime(article.readingMinutes)}</span>
            {article.platforms.map((platform) => (
              <span key={platform} className="rounded-full border border-white/15 px-2 py-0.5 text-xs">
                {platform}
              </span>
            ))}
          </div>
          <div className="mt-5">
            <ShareButton title={article.title} path={`/nyheter/${article.slug}`} />
          </div>

          {article.review ? (
            <section className="mt-8 rounded-3xl border border-white/10 bg-[#10131a] p-5">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-white/50">Betyg</p>
                  <p className="font-display text-6xl text-[#ff4d3a]">{formatScore(article.review.score)}</p>
                </div>
                <p className="max-w-xl text-sm leading-7 text-white/75">{article.review.verdict}</p>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <h2 className="font-display text-2xl text-white">Plus</h2>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-white/75">
                    {article.review.plus.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="font-display text-2xl text-white">Minus</h2>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-white/75">
                    {article.review.minus.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          ) : null}

          <div className="mt-8 space-y-5 text-base leading-8 text-white/85">
            {article.body.map((block, index) => {
              if (block.type === "heading") {
                return (
                  <h2 key={`${block.text}-${index}`} className="pt-3 font-display text-3xl text-white">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "list") {
                return (
                  <ul key={`list-${index}`} className="list-disc space-y-2 pl-5">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              }
              if (block.type === "quote") {
                return (
                  <blockquote
                    key={`quote-${index}`}
                    className="border-l-4 border-[#ff4d3a] bg-white/5 px-4 py-3 text-lg italic text-white"
                  >
                    {block.text}
                  </blockquote>
                );
              }
              return <p key={`p-${index}`}>{block.text}</p>;
            })}
          </div>
        </div>

        <aside className="h-fit rounded-3xl border border-white/10 bg-[#10131a] p-5 lg:sticky lg:top-24">
          <h2 className="font-display text-2xl text-white">Fakta</h2>
          <dl className="mt-4 space-y-3">
            {article.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs uppercase tracking-[0.14em] text-white/45">{fact.label}</dt>
                <dd className="mt-1 text-sm text-white">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      {related.length > 0 ? (
        <section className="border-t border-white/10 bg-[#0b0d13]">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-3xl text-white">Relaterade artiklar</h2>
              <Link href="/" className="text-sm text-[#ffb3aa] hover:text-white">
                Fler nyheter
              </Link>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  );
}
