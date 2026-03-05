import type { Metadata } from "next";
import { MOCK_POEMS, MOCK_POETS } from "@/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const poem = MOCK_POEMS.find((p) => p.id === id);
  const poet = poem?.authorId ? MOCK_POETS[poem.authorId] : null;

  if (!poem || !poet) {
    return { title: "Poem Not Found" };
  }

  const plainExcerpt = poem.excerpt.replace(/<[^>]+>/g, "").slice(0, 155);
  const description = `"${plainExcerpt}" — ${poet.name} on WordStack`;

  return {
    title: `${poem.title} by ${poet.name}`,
    description,
    openGraph: {
      type: "article",
      title: `${poem.title} by ${poet.name}`,
      description,
      url: `https://wordstack.app/modern/poem/${id}`,
      siteName: "WordStack",
    },
    twitter: {
      card: "summary",
      title: `${poem.title} by ${poet.name}`,
      description,
    },
  };
}

export default function PoemLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
