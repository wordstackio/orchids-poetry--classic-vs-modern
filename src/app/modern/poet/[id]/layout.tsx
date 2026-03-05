import type { Metadata } from "next";
import { MOCK_POETS } from "@/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const poet = MOCK_POETS[id];

  if (!poet) {
    return { title: "Poet Not Found" };
  }

  const description = poet.bio
    ? `${poet.bio} — Read ${poet.name}'s poetry on WordStack.`
    : `Read poems by ${poet.name} on WordStack. ${poet.followersCount.toLocaleString()} followers.`;

  return {
    title: `${poet.name} — Poetry`,
    description,
    openGraph: {
      type: "profile",
      title: `${poet.name} on WordStack`,
      description,
      url: `https://wordstack.app/modern/poet/${id}`,
      siteName: "WordStack",
      images: poet.avatar ? [{ url: poet.avatar, alt: poet.name }] : undefined,
    },
    twitter: {
      card: "summary",
      title: `${poet.name} on WordStack`,
      description,
    },
  };
}

export default function PoetLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
