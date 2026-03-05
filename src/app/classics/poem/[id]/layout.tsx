import type { Metadata } from "next";
import { CLASSIC_POEMS, CLASSIC_POETS } from "@/data/classics";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const poem = CLASSIC_POEMS.find((p) => p.id === id);
  const poet = poem ? CLASSIC_POETS.find((p) => p.id === poem.authorId) : null;

  if (!poem || !poet) {
    return { title: "Classic Poem Not Found" };
  }

  const description = `Read "${poem.title}" by ${poet.name} (${poem.year}). ${poem.about.slice(0, 120)}...`;

  return {
    title: `${poem.title} — ${poet.name} (${poem.year})`,
    description,
    openGraph: {
      type: "article",
      title: `${poem.title} by ${poet.name}`,
      description,
      url: `https://wordstack.app/classics/poem/${id}`,
      siteName: "WordStack",
    },
    twitter: {
      card: "summary",
      title: `${poem.title} by ${poet.name}`,
      description,
    },
  };
}

export default function ClassicPoemLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
