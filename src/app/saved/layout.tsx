import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Saved Poems",
  description:
    "Your personal collection of saved poems on WordStack. Revisit original verse and classic poetry you love.",
  openGraph: {
    title: "Saved Poems — WordStack",
    description: "Your personal collection of saved poems on WordStack.",
    url: "https://wordstack.app/saved",
  },
};

export default function SavedLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
