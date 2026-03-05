import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Poetry Feed",
  description:
    "Discover the latest original poems from poets around the world. Follow your favourite poets and explore new voices on WordStack.",
  openGraph: {
    title: "Poetry Feed — WordStack",
    description:
      "Discover the latest original poems from poets around the world on WordStack.",
    url: "https://wordstack.app/modern",
  },
};

export default function FeedLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
