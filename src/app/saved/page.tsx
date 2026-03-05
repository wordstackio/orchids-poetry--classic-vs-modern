"use client";

import { useUser } from "@/context/UserContext";
import { 
  Bookmark, 
  Heart, 
  X, 
  ArrowLeft,
  Search,
  BookOpen
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SavedPoemsPage() {
  const { savedPoems, removePoem } = useUser();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-300 pb-32 font-friendly">
      <main className="max-w-xl mx-auto px-4 pt-24">
        {/* Back Button & Header */}
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => router.back()}
              className="p-2 -ml-2 hover:bg-gray-100 dark:hover:bg-zinc-900 rounded-full transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Saved Poems</h1>
              <p className="text-sm opacity-40">
                {savedPoems.length === 0 
                  ? "Your collection is waiting" 
                  : `${savedPoems.length} ${savedPoems.length === 1 ? 'poem' : 'poems'} in your stack`}
              </p>
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#ff4d4d]/10 flex items-center justify-center text-[#ff4d4d]">
            <Bookmark size={24} fill="currentColor" />
          </div>
        </div>

        {savedPoems.length === 0 ? (
          <div className="py-20 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="w-20 h-20 rounded-full bg-gray-50 dark:bg-zinc-950 flex items-center justify-center mx-auto mb-8 border border-gray-100 dark:border-zinc-900 border-dashed">
              <Heart className="w-8 h-8 text-gray-200 dark:text-zinc-800" />
            </div>
            <h3 className="text-xl font-bold mb-3">Your collection is empty</h3>
            <p className="text-sm opacity-40 max-w-[280px] mx-auto mb-10 leading-relaxed">
              Find verses that speak to you and save them here for a rainy day.
            </p>
            <div className="flex flex-col gap-3 max-w-[200px] mx-auto">
              <Link 
                href="/modern"
                className="flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-2xl font-bold text-sm hover:bg-[#ff4d4d] dark:hover:bg-[#ff4d4d] transition-all"
              >
                <Search size={16} />
                Explore Modern
              </Link>
              <Link 
                href="/classics"
                className="flex items-center justify-center gap-2 bg-gray-50 dark:bg-zinc-950 px-6 py-3 rounded-2xl font-bold text-sm hover:bg-gray-100 dark:hover:bg-zinc-900 transition-all border border-gray-100 dark:border-zinc-900"
              >
                <BookOpen size={16} />
                Read Classics
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 animate-in fade-in duration-500">
            <p className="text-[10px] font-bold text-black/30 dark:text-white/30 uppercase tracking-[0.2em] mb-2 pl-2">
              Your Curated Stacks
            </p>
            {savedPoems.map((poem, index) => (
              <div 
                key={poem.id}
                className="group relative bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 p-6 rounded-3xl hover:border-[#ff4d4d]/30 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Link 
                  href={poem.href}
                  className="block pr-10"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#ff4d4d]" />
                    <h4 className="font-bold text-black dark:text-white text-lg tracking-tight group-hover:text-[#ff4d4d] transition-colors">
                      {poem.title}
                    </h4>
                  </div>
                  <p className="text-sm text-black/50 dark:text-white/50 line-clamp-2 italic leading-relaxed">
                    "{poem.preview}"
                  </p>
                </Link>
                <button
                  onClick={() => removePoem(poem.id)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 p-3 text-gray-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-2xl transition-all"
                  title="Remove from saved"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Pro Tip */}
        {savedPoems.length > 0 && (
          <div className="mt-12 p-6 bg-gradient-to-br from-[#ff4d4d]/5 to-orange-500/5 rounded-3xl border border-[#ff4d4d]/10">
            <h5 className="text-xs font-bold uppercase tracking-widest text-[#ff4d4d] mb-2">Pro Tip</h5>
            <p className="text-xs opacity-60 leading-relaxed">
              Your saved poems are stored locally on this device. Upgrade to Pro to sync your stack across all your devices and export them as PDF.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
