"use client";

import { use } from "react";
import { ArrowLeft, BookOpen, Calendar, MapPin, ArrowRight, Bookmark, Share2 } from "lucide-react";
import Link from "next/link";
import { CLASSIC_POETS, CLASSIC_POEMS } from "@/data/classics";
import { useUser } from "@/context/UserContext";

export default function ClassicPoetPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { savePoem, removePoem, isPoemSaved } = useUser();
  const poet = CLASSIC_POETS.find(p => p.id === id);
  const poems = CLASSIC_POEMS.filter(p => p.authorId === id);

  const handleToggleSave = (poem: any) => {
    if (isPoemSaved(poem.id)) {
      removePoem(poem.id);
    } else {
      savePoem({
        id: poem.id,
        title: poem.title,
        preview: poem.content.slice(0, 100) + "...",
        href: `/classics/poem/${poem.id}`
      });
    }
  };

  const handleShare = async (poem: any) => {
    const shareData = {
      title: poem.title,
      text: `Read "${poem.title}" by ${poet?.name} on WordStack.`,
      url: `${window.location.origin}/classics/poem/${poem.id}`,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareData.url);
        alert("Link copied to clipboard!");
      } catch (err) {
        console.error("Failed to copy link:", err);
      }
    }
  };

  if (!poet) {
    return (
      <div className="min-h-screen bg-[#fdfaf1] dark:bg-[#12100e] text-[#3a2e2b] dark:text-[#e5d5c5] flex items-center justify-center p-8 transition-colors duration-500">
        <div className="fixed inset-0 opacity-[0.03] dark:opacity-[0.07] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')] invert dark:invert-0"></div>
        <div className="text-center relative z-10">
          <p className="text-2xl font-serif italic mb-6 opacity-40">Poet not found...</p>
          <Link href="/classics" className="inline-flex items-center gap-2 font-sans font-bold uppercase tracking-widest text-xs border-b-2 border-[#3a2e2b] dark:border-[#e5d5c5] pb-1 hover:opacity-100 transition-all">
            <ArrowLeft size={14} /> Back to Classics
          </Link>
        </div>
      </div>
    );
  }

return (
<div className="min-h-screen bg-[#fdfaf1] dark:bg-[#12100e] text-[#3a2e2b] dark:text-[#e5d5c5] font-serif transition-colors duration-500">

{/* Background texture */}
<div className="fixed inset-0 opacity-[0.03] dark:opacity-[0.07] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')] invert dark:invert-0"></div>

<main className="relative z-10 max-w-4xl mx-auto px-6 py-20 pb-32">
<Link 
href="/classics" 
className="inline-flex items-center gap-2 mb-12 font-sans font-bold uppercase tracking-widest text-xs opacity-40 hover:opacity-100 dark:hover:text-[#e5d5c5] transition-all"
>
<ArrowLeft size={14} /> Back to Search
</Link>

{/* Profile Header */}
<div className="flex flex-col md:flex-row gap-12 mb-20">
<div className="w-full md:w-1/3 aspect-[3/4] rounded-2xl overflow-hidden border-4 border-white dark:border-white/10 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500 bg-white/5">
<img src={poet.image} alt={poet.name} className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-700" />
</div>

<div className="flex-1 flex flex-col justify-center">
<h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight leading-none">
{poet.name}
</h1>
<p className="text-sm font-sans font-black uppercase tracking-[0.2em] opacity-40 mb-8">
{poet.era}
</p>

<div className="grid grid-cols-2 gap-8 mb-8">
<div>
<p className="text-[10px] font-sans font-bold uppercase tracking-widest opacity-30 mb-1 flex items-center gap-1">
<Calendar size={10} /> Born
</p>
<p className="font-bold opacity-80">{poet.born}</p>
</div>
<div>
<p className="text-[10px] font-sans font-bold uppercase tracking-widest opacity-30 mb-1 flex items-center gap-1">
<Calendar size={10} /> Died
</p>
<p className="font-bold opacity-80">{poet.died}</p>
</div>
</div>

<p className="text-xl leading-relaxed opacity-90 mb-8 border-l-4 border-[#3a2e2b]/10 dark:border-[#e5d5c5]/10 pl-6 py-2 font-medium-serif">
{poet.bio}
</p>
</div>
</div>

{/* Works Section */}
<section>
<div className="flex items-center gap-4 mb-10">
<div className="w-10 h-10 rounded-xl bg-[#3a2e2b]/5 dark:bg-white/5 flex items-center justify-center">
<BookOpen className="opacity-40" />
</div>
<h2 className="text-xs font-sans font-black uppercase tracking-[0.2em] opacity-40">
Collected Works
</h2>
</div>

<div className="grid grid-cols-1 gap-4">
{poems.map(poem => {
  const isSaved = isPoemSaved(poem.id);
  return (
    <div
      key={poem.id}
      className="group flex items-center gap-6 p-6 rounded-2xl bg-white dark:bg-[#1c1816] border-2 border-[#3a2e2b]/5 dark:border-[#e5d5c5]/5 hover:border-[#3a2e2b]/10 dark:hover:border-[#e5d5c5]/20 transition-all shadow-sm hover:shadow-xl"
    >
      <Link href={`/classics/poem/${poem.id}`} className="flex-1">
        <h4 className="text-2xl font-bold mb-2 group-hover:translate-x-1 transition-transform group-hover:text-black dark:group-hover:text-white">
          {poem.title}
        </h4>
        <div className="flex items-center gap-4 text-xs font-sans font-bold uppercase tracking-widest opacity-30">
          <span>{poem.year}</span>
          <span>•</span>
          <span>{poem.readingTime} read</span>
        </div>
      </Link>
      
      <div className="flex items-center gap-3">
        <button 
          onClick={() => handleShare(poem)}
          className="p-3 rounded-xl hover:bg-[#3a2e2b]/5 dark:hover:bg-white/5 transition-colors opacity-0 group-hover:opacity-100 transition-opacity"
          title="Share Poem"
        >
          <Share2 size={18} strokeWidth={1.5} />
        </button>
        <button 
          onClick={() => handleToggleSave(poem)}
          className={`p-3 rounded-xl transition-all ${
            isSaved 
              ? "text-[#3a2e2b] dark:text-[#e5d5c5] bg-[#3a2e2b]/5 dark:bg-white/5" 
              : "text-[#3a2e2b]/30 dark:text-[#e5d5c5]/30 hover:text-[#3a2e2b] dark:hover:text-[#e5d5c5] opacity-0 group-hover:opacity-100"
          }`}
          title={isSaved ? "Remove from Saved" : "Save Poem"}
        >
          <Bookmark size={18} strokeWidth={isSaved ? 0 : 1.5} fill={isSaved ? "currentColor" : "none"} />
        </button>
        <Link href={`/classics/poem/${poem.id}`}>
          <ArrowRight size={20} className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all ml-2" />
        </Link>
      </div>
    </div>
  );
})}
{poems.length === 0 && (
<div className="p-12 text-center rounded-2xl border-2 border-dashed border-[#3a2e2b]/10 dark:border-[#e5d5c5]/10 italic opacity-40">
More works by {poet.name} are being added...
</div>
)}
</div>
</section>
</main>
</div>
);
}
