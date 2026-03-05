"use client";

import { useState, useMemo } from "react";
import { Search, Shuffle, Users, BookOpen, Target, ArrowRight, Bookmark, Share2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CLASSIC_POETS, CLASSIC_POEMS, CLASSICS_STATS } from "@/data/classics";
import { useUser } from "@/context/UserContext";

export default function ClassicsPage() {
  const { allClassics, savePoem, removePoem, isPoemSaved } = useUser();
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const router = useRouter();

  // Combine static and dynamic classics
  const combinedPoems = useMemo(() => {
    const dynamicClassics = (allClassics || [])
      .filter(p => p.published)
      .map(p => ({
        id: p.id,
        title: p.title,
        authorId: "dynamic", // Placeholder
        authorName: p.authorName,
        content: p.content,
        isDynamic: true
      }));

    const staticClassics = CLASSIC_POEMS.map(p => ({
      ...p,
      authorName: CLASSIC_POETS.find(cp => cp.id === p.authorId)?.name || "Unknown",
      isDynamic: false
    }));

    return [...dynamicClassics, ...staticClassics];
  }, [allClassics]);

  const filteredResults = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return { poets: [], poems: [] };
    
    return {
      poets: CLASSIC_POETS.filter(p => p.name.toLowerCase().includes(query)),
      poems: combinedPoems.filter(p => p.title.toLowerCase().includes(query) || p.authorName.toLowerCase().includes(query))
    };
  }, [searchQuery, combinedPoems]);

  const handleRandomPoem = () => {
    if (combinedPoems.length === 0) return;
    const randomIndex = Math.floor(Math.random() * combinedPoems.length);
    router.push(`/classics/poem/${combinedPoems[randomIndex].id}`);
  };

  const recentAdditions = useMemo(() => {
    return combinedPoems.slice(0, 4);
  }, [combinedPoems]);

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
      text: `Read "${poem.title}" by ${poem.authorName} on WordStack.`,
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

return (
<div className="min-h-screen bg-[#fdfaf1] dark:bg-[#12100e] text-[#3a2e2b] dark:text-[#e5d5c5] font-serif transition-colors duration-500">

{/* Background texture */}
<div className="fixed inset-0 opacity-[0.03] dark:opacity-[0.07] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')] invert dark:invert-0"></div>

<main className="relative z-10 max-w-4xl mx-auto px-6 py-20 pb-32">
<div className="text-center mb-16">
<h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
THE CLASSICS
</h1>
<p className="italic text-xl opacity-80 max-w-2xl mx-auto">
“The search for timeless words begins here.”
</p>
</div>

{/* Search & Random Section */}
<div className="flex flex-col md:flex-row gap-4 mb-20">
<div className="relative flex-1">
<div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
<Search className="text-[#3a2e2b]/40 dark:text-[#e5d5c5]/40" size={20} />
</div>
<input
type="text"
placeholder="Search poets or poems..."
value={searchQuery}
onChange={(e) => {
setSearchQuery(e.target.value);
setShowResults(true);
}}
onFocus={() => setShowResults(true)}
className="w-full bg-white/50 dark:bg-white/5 border-2 border-[#3a2e2b]/10 dark:border-[#e5d5c5]/10 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-[#3a2e2b]/30 dark:focus:border-[#e5d5c5]/30 transition-all text-lg placeholder:text-[#3a2e2b]/30 dark:placeholder:text-[#e5d5c5]/30"
/>

{/* Autocomplete Results */}
{showResults && searchQuery && (
<div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#1c1816] border-2 border-[#3a2e2b]/10 dark:border-[#e5d5c5]/10 rounded-xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
{filteredResults.poets.length > 0 && (
<div className="p-2 border-b border-[#3a2e2b]/5 dark:border-[#e5d5c5]/5">
<p className="text-[10px] uppercase tracking-widest font-sans font-bold opacity-40 px-3 py-1">Poets</p>
{filteredResults.poets.map(poet => (
<Link
key={poet.id}
href={`/classics/poet/${poet.id}`}
className="flex items-center gap-3 px-3 py-2 hover:bg-[#fdfaf1] dark:hover:bg-white/5 rounded-lg transition-colors group"
>
<div className="w-8 h-8 rounded-full bg-[#3a2e2b]/5 dark:bg-white/5 overflow-hidden border border-[#3a2e2b]/10 dark:border-[#e5d5c5]/10">
<img src={poet.image} alt={poet.name} className="w-full h-full object-cover" />
</div>
<span className="font-bold">{poet.name}</span>
<ArrowRight size={14} className="ml-auto opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
</Link>
))}
</div>
)}

    {filteredResults.poems.length > 0 && (
    <div className="p-2">
    <p className="text-[10px] uppercase tracking-widest font-sans font-bold opacity-40 px-3 py-1">Poems</p>
    {filteredResults.poems.map(poem => (
    <Link
    key={poem.id}
    href={`/classics/poem/${poem.id}`}
    className="flex flex-col px-3 py-2 hover:bg-[#fdfaf1] dark:hover:bg-white/5 rounded-lg transition-colors group"
    >
    <span className="font-bold">{poem.title}</span>
    <span className="text-xs opacity-60">By {poem.authorName}</span>
    </Link>
    ))}
    </div>
    )}


{filteredResults.poets.length === 0 && filteredResults.poems.length === 0 && (
<div className="p-8 text-center italic opacity-40">
No results found for "{searchQuery}"
</div>
)}
</div>
)}
</div>

<button 
onClick={handleRandomPoem}
className="flex items-center justify-center gap-2 bg-[#3a2e2b] dark:bg-[#e5d5c5] text-[#fdfaf1] dark:text-[#12100e] px-8 py-4 rounded-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg"
>
<Shuffle size={20} />
Random Poem
</button>
</div>

{/* Platform Progress Stats */}
<section className="bg-white/40 dark:bg-white/5 border-2 border-[#3a2e2b]/5 dark:border-[#e5d5c5]/10 rounded-3xl p-8 md:p-12 mb-20 relative overflow-hidden group">
<div className="absolute top-0 right-0 p-8 opacity-[0.02] dark:opacity-[0.05] -rotate-12 transition-transform group-hover:rotate-0 duration-700">
<Target size={180} />
</div>

<h2 className="text-xs font-sans font-black uppercase tracking-[0.2em] mb-10 opacity-40 flex items-center gap-2">
<span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
Live Platform Progress
</h2>

<div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
<div>
<div className="flex items-center gap-4 mb-4">
<div className="w-12 h-12 rounded-xl bg-[#3a2e2b]/5 dark:bg-white/5 flex items-center justify-center">
<Users className="opacity-40" />
</div>
<div>
<p className="text-4xl font-bold">{CLASSICS_STATS.poetsCount.toLocaleString()}</p>
<p className="text-xs uppercase tracking-widest font-sans font-bold opacity-40">Poets Cataloged</p>
</div>
</div>
<div className="w-full bg-[#3a2e2b]/5 dark:bg-white/5 h-2 rounded-full overflow-hidden">
<div 
className="bg-[#3a2e2b]/20 dark:bg-[#e5d5c5]/40 h-full rounded-full transition-all duration-1000" 
style={{ width: `${(CLASSICS_STATS.poetsCount / CLASSICS_STATS.goalPoets) * 100}%` }}
></div>
</div>
<p className="text-[10px] mt-2 opacity-30 text-right">GOAL: {CLASSICS_STATS.goalPoets.toLocaleString()} POETS</p>
</div>

<div>
<div className="flex items-center gap-4 mb-4">
<div className="w-12 h-12 rounded-xl bg-[#3a2e2b]/5 dark:bg-white/5 flex items-center justify-center">
<BookOpen className="opacity-40" />
</div>
<div>
<p className="text-4xl font-bold">{CLASSICS_STATS.poemsCount.toLocaleString()}</p>
<p className="text-xs uppercase tracking-widest font-sans font-bold opacity-40">Poems Online</p>
</div>
</div>
<div className="w-full bg-[#3a2e2b]/5 dark:bg-white/5 h-2 rounded-full overflow-hidden">
<div 
className="bg-[#3a2e2b]/20 dark:bg-[#e5d5c5]/40 h-full rounded-full transition-all duration-1000" 
style={{ width: `${(CLASSICS_STATS.poemsCount / CLASSICS_STATS.goalPoems) * 100}%` }}
></div>
</div>
<p className="text-[10px] mt-2 opacity-30 text-right">GOAL: {CLASSICS_STATS.goalPoems.toLocaleString()} POEMS</p>
</div>
</div>
</section>

{/* Featured Selection */}
<section>
<h3 className="text-xs font-sans font-black uppercase tracking-[0.2em] mb-8 opacity-40">
Recent Additions
</h3>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
{recentAdditions.map(poem => {
  const isSaved = isPoemSaved(poem.id);
  return (
    <div
      key={poem.id}
      className="group bg-white dark:bg-[#1c1816] p-6 rounded-2xl border-2 border-[#3a2e2b]/5 dark:border-[#e5d5c5]/5 hover:border-[#3a2e2b]/10 dark:hover:border-[#e5d5c5]/20 transition-all shadow-sm hover:shadow-xl flex flex-col"
    >
      <Link href={`/classics/poem/${poem.id}`} className="flex-1">
        <p className="text-[10px] uppercase tracking-widest opacity-40 mb-2">
          {poem.authorName}
        </p>
        <h4 className="text-xl font-bold mb-3 group-hover:text-black dark:group-hover:text-white transition-colors">
          {poem.title}
        </h4>
        <div 
          className="text-sm opacity-60 line-clamp-2 leading-relaxed mb-4 font-medium-serif"
          dangerouslySetInnerHTML={{ __html: poem.content }}
        />
      </Link>
      
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#3a2e2b]/5 dark:border-[#e5d5c5]/5">
        <Link 
          href={`/classics/poem/${poem.id}`}
          className="text-[10px] font-sans font-bold uppercase tracking-widest inline-flex items-center gap-2 group-hover:gap-3 transition-all"
        >
          Read Poem <ArrowRight size={12} />
        </Link>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => handleShare(poem)}
            className="p-2 rounded-full hover:bg-[#3a2e2b]/5 dark:hover:bg-white/5 transition-colors"
            title="Share Poem"
          >
            <Share2 size={16} strokeWidth={1.5} />
          </button>
          <button 
            onClick={() => handleToggleSave(poem)}
            className={`p-2 rounded-full transition-all ${
              isSaved 
                ? "text-[#3a2e2b] dark:text-[#e5d5c5]" 
                : "text-[#3a2e2b]/30 dark:text-[#e5d5c5]/30 hover:text-[#3a2e2b] dark:hover:text-[#e5d5c5]"
            }`}
            title={isSaved ? "Remove from Saved" : "Save Poem"}
          >
            <Bookmark size={16} strokeWidth={isSaved ? 0 : 1.5} fill={isSaved ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
    </div>
  );
})}
</div>
</section>
</main>
</div>
);
}
