import Link from "next/link";
import { CoverArt } from "@/components/CoverArt";
import { formatDate, formatReadingTime } from "@/lib/format";
import type { Article } from "@/src/data/types";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-[#10131a] transition hover:-translate-y-0.5 hover:border-[#ff4d3a]/50">
      <Link href={`/nyheter/${article.slug}`} className="block">
        <CoverArt cover={article.cover} title={article.game ?? article.category} className="aspect-[16/10]" />
        <div className="space-y-3 p-4">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-[#ff4d3a] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
              {article.category}
            </span>
            {article.platforms.map((platform) => (
              <span
                key={platform}
                className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-white/70"
              >
                {platform}
              </span>
            ))}
          </div>
          <h3 className="font-display text-2xl leading-tight text-white group-hover:text-[#ffd2cb]">
            {article.title}
          </h3>
          <p className="line-clamp-3 text-sm leading-6 text-white/70">{article.dek}</p>
          <p className="text-xs text-white/50">
            {formatDate(article.publishedAt)} · {formatReadingTime(article.readingMinutes)}
          </p>
        </div>
      </Link>
    </article>
  );
}
