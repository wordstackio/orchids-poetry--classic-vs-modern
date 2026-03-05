import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Classic Poetry",
  description:
    "Read classic poems from the greatest poets in history — Walt Whitman, Emily Dickinson, Shakespeare, and more. Curated with context and analysis on WordStack.",
  openGraph: {
    title: "Classic Poetry — WordStack",
    description:
      "Read and explore classic poems with context and literary analysis on WordStack.",
    url: "https://wordstack.app/classics",
  },
};

export default function ClassicsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
