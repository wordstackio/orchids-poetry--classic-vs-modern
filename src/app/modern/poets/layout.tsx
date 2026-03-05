import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Poets",
  description:
    "Browse poets on WordStack. Discover original voices, follow your favourites, and read their latest work.",
  openGraph: {
    title: "Discover Poets — WordStack",
    description:
      "Browse and follow poets sharing original verse on WordStack.",
    url: "https://wordstack.app/modern/poets",
  },
};

export default function PoetsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
