import type { Metadata } from "next";
import { CLASSIC_POETS, CLASSIC_POEMS } from "@/data/classics";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const poet = CLASSIC_POETS.find((p) => p.id === id);

  if (!poet) {
    return { title: "Classic Poet Not Found" };
  }

  const poemCount = CLASSIC_POEMS.filter((p) => p.authorId === id).length;
  const description = `${poet.bio.slice(0, 140)}... Read ${poemCount > 0 ? poemCount : "their"} classic poem${poemCount !== 1 ? "s" : ""} on WordStack.`;

  return {
    title: `${poet.name} — Classic Poetry`,
    description,
    openGraph: {
      type: "profile",
      title: `${poet.name} | Classic Poetry on WordStack`,
      description,
      url: `https://wordstack.app/classics/poet/${id}`,
      siteName: "WordStack",
      images: poet.image ? [{ url: poet.image, alt: poet.name }] : undefined,
    },
    twitter: {
      card: "summary",
      title: `${poet.name} | Classic Poetry on WordStack`,
      description,
    },
  };
}

export default function ClassicPoetLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
