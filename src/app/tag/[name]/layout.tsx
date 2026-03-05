import type { Metadata } from "next";
import { MOCK_POEMS } from "@/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ name: string }>;
}): Promise<Metadata> {
  const { name } = await params;
  const tag = decodeURIComponent(name);
  const displayTag = tag.charAt(0).toUpperCase() + tag.slice(1);
  const count = MOCK_POEMS.filter((p) =>
    p.tags?.some((t) => t.toLowerCase() === tag.toLowerCase())
  ).length;

  const description = `Explore ${count > 0 ? count + "+" : ""} poems tagged ${displayTag} on WordStack. Discover poets writing about ${displayTag}.`;

    return {
      title: `${displayTag} Poems`,
      description,
      openGraph: {
        title: `${displayTag} Poetry on WordStack`,
        description,
        url: `https://wordstack.app/tag/${name}`,
        siteName: "WordStack",
      },
      twitter: {
        card: "summary",
        title: `${displayTag} Poetry on WordStack`,
        description,
      },
    };
}

export default function TagLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
