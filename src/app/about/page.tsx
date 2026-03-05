import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, Info, Feather, Globe, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "About WordStack",
  description:
    "Learn about WordStack — a platform built for poets and poetry lovers to share original verse, explore classics, and connect with readers worldwide.",
  openGraph: {
    title: "About WordStack",
    description:
      "WordStack is a platform built for poets and poetry lovers to share original verse and explore classic literature.",
    url: "https://wordstack.app/about",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white pt-24 pb-32 px-6">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <Link 
          href="/" 
          className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-black/40 dark:text-white/40 hover:text-[#ff4d4d] transition-colors mb-8"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="flex justify-center mb-12">
          <div className="p-3 bg-[#ff4d4d]/10 rounded-2xl">
            <Info className="w-8 h-8 text-[#ff4d4d]" />
          </div>
        </div>

        <h1 className="text-5xl font-black uppercase tracking-tighter mb-4">The Story of WordStack</h1>
        <p className="text-xl text-black/40 dark:text-white/40 font-bold uppercase tracking-widest max-w-xl mx-auto">
          WordStack is a sanctuary for the modern poet.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        <div className="p-8 bg-gray-50 dark:bg-zinc-950 rounded-3xl border border-gray-100 dark:border-zinc-900 group">
          <div className="p-3 bg-white dark:bg-black rounded-2xl w-fit mb-6 shadow-sm border border-gray-100 dark:border-zinc-900 group-hover:scale-110 transition-transform">
            <Feather className="w-6 h-6 text-[#ff4d4d]" />
          </div>
          <h3 className="text-lg font-black uppercase tracking-tight mb-2">Heritage</h3>
          <p className="text-sm text-black/60 dark:text-white/60 leading-relaxed">
            We honor the classics, preserving the timeless verses that shaped human history.
          </p>
        </div>

        <div className="p-8 bg-gray-50 dark:bg-zinc-950 rounded-3xl border border-gray-100 dark:border-zinc-900 group">
          <div className="p-3 bg-white dark:bg-black rounded-2xl w-fit mb-6 shadow-sm border border-gray-100 dark:border-zinc-900 group-hover:scale-110 transition-transform">
            <Globe className="w-6 h-6 text-[#ff4d4d]" />
          </div>
          <h3 className="text-lg font-black uppercase tracking-tight mb-2">Discovery</h3>
          <p className="text-sm text-black/60 dark:text-white/60 leading-relaxed">
            We amplify new voices, connecting modern poets with a global audience of readers.
          </p>
        </div>

        <div className="p-8 bg-gray-50 dark:bg-zinc-950 rounded-3xl border border-gray-100 dark:border-zinc-900 group">
          <div className="p-3 bg-white dark:bg-black rounded-2xl w-fit mb-6 shadow-sm border border-gray-100 dark:border-zinc-900 group-hover:scale-110 transition-transform">
            <Heart className="w-6 h-6 text-[#ff4d4d]" />
          </div>
          <h3 className="text-lg font-black uppercase tracking-tight mb-2">Sanctuary</h3>
          <p className="text-sm text-black/60 dark:text-white/60 leading-relaxed">
            We provide a peaceful space for writing, free from distractions and centered on art.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto space-y-12 mb-20">
        <section>
          <h2 className="text-2xl font-black uppercase tracking-tight mb-4">Our Vision</h2>
          <p className="text-lg text-black/60 dark:text-white/60 leading-relaxed font-medium">
            WordStack was born from a simple belief: that poetry is essential. In a world of fast-paced snippets, we wanted to build a home for the slow, the profound, and the beautifully crafted. Whether you're exploring the depths of Keats or sharing your first experimental verse, WordStack is here to help you stack your words into something eternal.
          </p>
        </section>
      </div>

      <div className="mt-20 pt-12 border-t border-gray-100 dark:border-zinc-900 text-center">
        <p className="text-[10px] font-black text-black/20 dark:text-white/20 uppercase tracking-[0.4em]">
          Elegance in every verse.
        </p>
      </div>
    </div>
  );
}
