import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Upgrade to Pro",
  description:
    "Unlock WordStack Pro — pin poems to your profile, get verified, enable analytics, manage comments, and more. Support the poets you love.",
  openGraph: {
    title: "Upgrade to WordStack Pro",
    description:
      "Unlock powerful tools for poets: profile pinning, analytics, verified badge, and more.",
    url: "https://wordstack.app/upgrade",
  },
};

export default function UpgradeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
