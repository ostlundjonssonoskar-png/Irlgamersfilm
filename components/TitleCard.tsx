import Image from "next/image";
import Link from "next/link";
import { clipSources, titleMeta } from "@/lib/catalog";
import type { Title } from "@/lib/types";

export function TitleCard({ title }: { title: Title }) {
  const poster = clipSources(title.clip).poster;

  return (
    <Link
      href={`/film/${title.slug}`}
      className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:-translate-y-0.5 hover:border-[#e8b86d]/50"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={poster}
          alt=""
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2 py-1 text-[11px] uppercase tracking-[0.14em] text-[#e8b86d]">
          {title.kind === "film" ? "Film" : "Serie"}
        </span>
        <div className="absolute inset-x-0 bottom-0 p-4">
          <h3 className="font-serif text-xl text-white">{title.title}</h3>
          <p className="mt-1 text-xs text-white/70">{titleMeta(title)}</p>
        </div>
      </div>
      <p className="line-clamp-2 px-4 py-3 text-sm text-white/70">{title.tagline}</p>
    </Link>
  );
}
