"use client";

import { use, useMemo } from "react";
import { ArrowLeft, BookOpen, Calendar, Clock, Quote, Sparkles, User, ArrowRight, Bookmark, MapPin, Share2 } from "lucide-react";
import Link from "next/link";
import { CLASSIC_POEMS, CLASSIC_POETS } from "@/data/classics";
import { useUser } from "@/context/UserContext";

export default function ClassicPoemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { allClassics, savePoem, removePoem, isPoemSaved } = useUser();

  const poem = useMemo(() => {
    // Check static first
    const staticPoem = CLASSIC_POEMS.find(p => p.id === id);
    if (staticPoem) return { ...staticPoem, isDynamic: false };

    // Check dynamic
    const dynamicPoem = allClassics.find(p => p.id === id);
    if (dynamicPoem) return { ...dynamicPoem, isDynamic: true };

    return null;
  }, [id, allClassics]);

  const poet = useMemo(() => {
    if (!poem) return null;
    if ("authorId" in poem && poem.authorId !== "dynamic") {
      return CLASSIC_POETS.find(p => p.id === poem.authorId);
    }
    return {
      id: "dynamic",
      name: (poem as any).authorName || "Unknown Author",
      bio: "",
      image: ""
    };
  }, [poem]);

  const isSaved = isPoemSaved(id);

  const handleToggleSave = () => {
    if (isSaved) {
      removePoem(id);
    } else if (poem) {
      savePoem({
        id: poem.id,
        title: poem.title,
        preview: poem.content.slice(0, 100) + "...",
        href: `/classics/poem/${poem.id}`
      });
    }
  };

  const handleShare = async () => {
    if (!poem) return;
    
    const shareData = {
      title: poem.title,
      text: `Read "${poem.title}" by ${poet?.name || (poem as any).authorName} on WordStack.`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      // Fallback: Copy to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href);
        alert("Link copied to clipboard!");
      } catch (err) {
        console.error("Failed to copy link:", err);
      }
    }
  };

  if (!poem) {
    return (
      <div className="min-h-screen bg-[#fdfaf1] dark:bg-[#12100e] text-[#3a2e2b] dark:text-[#e5d5c5] flex items-center justify-center p-8 transition-colors duration-500">
        <div className="fixed inset-0 opacity-[0.03] dark:opacity-[0.07] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')] invert dark:invert-0"></div>
        <div className="text-center relative z-10">
          <p className="text-2xl font-serif italic mb-6 opacity-40">Poem not found...</p>
          <Link href="/classics" className="inline-flex items-center gap-2 font-sans font-bold uppercase tracking-widest text-xs border-b-2 border-[#3a2e2b] dark:border-[#e5d5c5] pb-1 hover:opacity-100 transition-all">
            <ArrowLeft size={14} /> Back to Classics
          </Link>
        </div>
      </div>
    );
  }

  // SEO
  const displayTitle = (poem as any).seoTitle || poem.title;
  const displayDesc = (poem as any).seoDescription || (poem as any).about || "";

  return (
    <div className="min-h-screen bg-[#fdfaf1] dark:bg-[#12100e] text-[#3a2e2b] dark:text-[#e5d5c5] font-serif transition-colors duration-500">
      <title>{displayTitle}</title>
      <meta name="description" content={displayDesc} />

      {/* Background texture */}
      <div className="fixed inset-0 opacity-[0.03] dark:opacity-[0.07] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')] invert dark:invert-0"></div>

      <main className="relative z-10 max-w-4xl mx-auto px-6 py-20 pb-32">
        <div className="flex items-center justify-between mb-12">
          <Link 
            href="/classics" 
            className="inline-flex items-center gap-2 font-sans font-bold uppercase tracking-widest text-xs opacity-40 hover:opacity-100 dark:hover:text-[#e5d5c5] transition-all"
          >
            <ArrowLeft size={14} /> Back to Search
          </Link>

          <div className="flex items-center gap-3">
            <button 
              onClick={handleShare}
              className="p-3 rounded-full border-2 border-[#3a2e2b]/10 dark:border-[#e5d5c5]/10 hover:border-[#3a2e2b] dark:hover:border-[#e5d5c5] transition-all duration-500"
              title="Share Poem"
            >
              <Share2 size={20} strokeWidth={1.5} />
            </button>

            <button 
              onClick={handleToggleSave}
              className={`p-3 rounded-full border-2 transition-all duration-500 ${
                isSaved 
                  ? "bg-[#3a2e2b] dark:bg-[#e5d5c5] text-[#fdfaf1] dark:text-[#12100e] border-[#3a2e2b] dark:border-[#e5d5c5]" 
                  : "border-[#3a2e2b]/10 dark:border-[#e5d5c5]/10 hover:border-[#3a2e2b] dark:hover:border-[#e5d5c5]"
              }`}
            >
              <Bookmark size={20} strokeWidth={isSaved ? 0 : 1.5} fill={isSaved ? "currentColor" : "none"} />
            </button>
          </div>
        </div>

        {/* Poem Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
            {poem.title}
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm font-sans font-bold uppercase tracking-widest opacity-40">
            <div className="flex items-center gap-2">
              <User size={14} /> By {poet?.name || (poem as any).authorName}
            </div>
            {poem.year && (
              <div className="flex items-center gap-2">
                <Calendar size={14} /> Year: {poem.year}
              </div>
            )}
            {(poem as any).location && (
              <div className="flex items-center gap-2">
                <MapPin size={14} /> Loc: {(poem as any).location}
              </div>
            )}
            {(poem as any).era && (
              <div className="flex items-center gap-2">
                <BookOpen size={14} /> Era: {(poem as any).era}
              </div>
            )}
            {(poem as any).readingTime && (
              <div className="flex items-center gap-2">
                <Clock size={14} /> Reading time: {(poem as any).readingTime}
              </div>
            )}
          </div>
        </div>

        <hr className="border-[#3a2e2b]/10 dark:border-[#e5d5c5]/10 mb-20" />

        {/* The Poem Content */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10 opacity-30 dark:opacity-50">
            <Quote size={24} />
            <h2 className="text-xs font-sans font-black uppercase tracking-[0.2em]">The Poem</h2>
          </div>
          <div 
            className={`text-2xl md:text-3xl leading-[1.8] opacity-90 dark:opacity-100 whitespace-pre-wrap max-w-2xl mx-auto font-medium-serif ${(poem as any).alignment === "center" ? "text-center" : "text-left"}`}
            dangerouslySetInnerHTML={{ __html: poem.content }}
          />
        </section>

        {(poem as any).about && (
          <>
            <hr className="border-[#3a2e2b]/10 dark:border-[#e5d5c5]/10 mb-24" />
            <section className="mb-24 grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="md:col-span-1">
                <h3 className="text-2xl font-bold mb-4 tracking-tight">What Is This Poem About?</h3>
                <div className="w-12 h-1 bg-[#3a2e2b] dark:bg-[#e5d5c5] mb-6"></div>
              </div>
              <div className="md:col-span-2 text-xl leading-relaxed opacity-80 dark:opacity-70 font-medium-serif">
                {(poem as any).about}
              </div>
            </section>
          </>
        )}

        {/* Themes & Devices */}
        {((poem as any).themes?.length > 0 || (poem as any).literaryDevices?.length > 0 || (poem as any).tags?.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-24">
            {((poem as any).themes?.length > 0 || (poem as any).tags?.length > 0) && (
              <section>
                <h3 className="text-2xl font-bold mb-8 tracking-tight flex items-center gap-3">
                  <Sparkles size={24} className="opacity-30 dark:opacity-50" /> Themes & Tags
                </h3>
                <div className="flex flex-wrap gap-3">
                  {((poem as any).themes || []).concat((poem as any).tags || []).map((item: string) => (
                    <span 
                      key={item} 
                      className="px-4 py-2 rounded-full bg-white dark:bg-white/5 border-2 border-[#3a2e2b]/5 dark:border-[#e5d5c5]/10 text-xs font-sans font-bold uppercase tracking-widest opacity-60 hover:opacity-100 dark:hover:text-[#e5d5c5] hover:border-[#3a2e2b]/10 dark:hover:border-[#e5d5c5]/20 transition-all cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {(poem as any).literaryDevices?.length > 0 && (
              <section>
                <h3 className="text-2xl font-bold mb-8 tracking-tight flex items-center gap-3">
                  <BookOpen size={24} className="opacity-30 dark:opacity-50" /> Literary Devices
                </h3>
                <div className="space-y-6">
                  {(poem as any).literaryDevices.map((device: any) => (
                    <div key={device.name}>
                      <p className="font-bold mb-1">{device.name}</p>
                      <p className="text-sm opacity-60 dark:opacity-50 leading-relaxed">{device.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* Why This Poem Still Matters Today */}
        {(poem as any).whyItMatters && (
          <section className="bg-white dark:bg-white/5 p-12 rounded-3xl border-2 border-[#3a2e2b]/5 dark:border-[#e5d5c5]/10 mb-24 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] dark:opacity-[0.05] group-hover:scale-110 transition-transform duration-700">
              <Quote size={120} />
            </div>
            <h3 className="text-2xl font-bold mb-6 tracking-tight relative z-10">Why This Poem Still Matters Today</h3>
            <p className="text-xl leading-relaxed opacity-70 dark:opacity-60 relative z-10 font-medium-serif">
              {(poem as any).whyItMatters}
            </p>
          </section>
        )}

        {/* About the Poet */}
        {poet && poet.id !== "dynamic" && (
          <section className="bg-[#3a2e2b] dark:bg-[#0a0908] text-[#fdfaf1] dark:text-[#e5d5c5] p-12 rounded-3xl shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-20 grayscale group-hover:grayscale-0 transition-all duration-700 pointer-events-none">
              <img src={poet.image} alt={poet.name} className="w-full h-full object-cover" />
            </div>

            <div className="relative z-10 max-w-xl">
              <h3 className="text-2xl font-bold mb-6 tracking-tight">About {poet.name}</h3>
              <p className="text-lg leading-relaxed opacity-90 mb-8 font-medium-serif">
                {poet.bio}
              </p>
              <Link 
                href={`/classics/poet/${poet.id}`}
                className="inline-flex items-center gap-3 font-sans font-bold uppercase tracking-widest text-xs border-b-2 border-[#fdfaf1]/40 dark:border-[#e5d5c5]/40 pb-1 hover:border-[#fdfaf1] dark:hover:border-[#e5d5c5] transition-all group"
              >
                View Poet Profile <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
