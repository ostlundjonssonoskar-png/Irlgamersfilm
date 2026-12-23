import { notFound } from "next/navigation";
import { TitleDetail } from "@/components/TitleDetail";
import { TITLES, getTitle } from "@/lib/catalog";

export function generateStaticParams() {
  return TITLES.map((title) => ({ slug: title.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = getTitle(slug);
  if (!title) {
    return { title: "Titeln saknas" };
  }
  return {
    title: title.title,
    description: title.synopsis,
  };
}

export default async function TitlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = getTitle(slug);
  if (!title) notFound();
  return <TitleDetail title={title} />;
}
