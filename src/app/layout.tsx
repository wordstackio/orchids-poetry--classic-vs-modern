import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { UserProvider } from "@/context/UserContext";
import Header from "@/components/Header";
import MobileNav from "@/components/MobileNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "WordStack — Discover & Share Poetry",
    template: "%s | WordStack",
  },
  description:
    "WordStack is a poetry platform where poets share original verse, explore classic literature, and connect with readers who love the written word.",
  metadataBase: new URL("https://wordstack.app"),
  openGraph: {
    type: "website",
    siteName: "WordStack",
    title: "WordStack — Discover & Share Poetry",
    description:
      "A home for poets and poetry lovers. Read, write, and share original verse and classic poems.",
    url: "https://wordstack.app",
  },
  twitter: {
    card: "summary",
    site: "@wordstackapp",
    title: "WordStack — Discover & Share Poetry",
    description:
      "A home for poets and poetry lovers. Read, write, and share original verse and classic poems.",
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} ${sourceSerif.variable} antialiased min-h-screen bg-white dark:bg-black transition-colors duration-300`}
      >
        <UserProvider>
          <Header />
          {children}
          <MobileNav />
        </UserProvider>
      </body>
    </html>
  );
}
