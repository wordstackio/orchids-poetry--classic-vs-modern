"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import { 
  ArrowLeft, 
  Heart, 
  MessageSquare, 
  MoreHorizontal,
  Ban,
  ShieldAlert,
  Hash,
  Users
} from "lucide-react";
import Link from "next/link";
import { Poem, Poet, Tag } from "@/types";
import { useUser } from "@/context/UserContext";
import { useScrollHeader } from "@/hooks/useScrollHeader";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function TagPage() {
  const params = useParams();
  const router = useRouter();
  const tagName = decodeURIComponent(params.name as string);
  const { blockedPoetIds, blockPoet, following, allPoets, allPoems, allTags, updateGlobalPoem } = useUser();
  const isVisible = useScrollHeader();
  
  const [activeTab, setActiveTab] = useState("RECENT");
  const tabs = ["YOUR FEED", "RECENT", "FOLLOWING"];

  const tag = allTags.find(t => t.name.toLowerCase() === tagName.toLowerCase());

  // Filter poems for this tag
  const tagPoems = useMemo(() => {
    return allPoems.filter(p => 
      !blockedPoetIds.includes(p.authorId) && 
      p.tags?.some(t => t.toLowerCase() === tagName.toLowerCase())
    );
  }, [allPoems, blockedPoetIds, tagName]);

  const filteredPoems = useMemo(() => {
    let result = [...tagPoems];

    if (activeTab === "FOLLOWING") {
      result = result.filter(p => following.some(f => f.id === p.authorId));
      result.sort((a, b) => {
        const scoreA = new Date(a.createdAt).getTime() + (a.likes * 3600000) + (a.comments * 7200000);
        const scoreB = new Date(b.createdAt).getTime() + (b.likes * 3600000) + (b.comments * 7200000);
        return scoreB - scoreA;
      });
    } else if (activeTab === "RECENT") {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (activeTab === "YOUR FEED") {
      result = result.filter(p => {
        const author = allPoets.find(ap => ap.id === p.authorId);
        return author?.isPro;
      });
      const seenPoets = new Set();
      result = result.filter(p => {
        if (seenPoets.has(p.authorId)) return false;
        seenPoets.add(p.authorId);
        return true;
      });
      result.sort((a, b) => (b.likes + b.comments) - (a.likes + a.comments));
    }

    return result;
  }, [tagPoems, activeTab, following, allPoets, tagPoems]);

  const handleLike = (id: string) => {
    const poem = allPoems.find(p => p.id === id);
    if (!poem) return;
    const isLiked = !poem.isLiked;
    updateGlobalPoem(id, {
      isLiked,
      likes: isLiked ? poem.likes + 1 : poem.likes - 1
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white pb-20 font-sans">
      {/* Header */}
      <header className={`sticky top-0 md:top-[64px] z-30 bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-gray-100 dark:border-zinc-900 px-4 py-3 transition-all duration-500 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-[calc(100%+64px)]"}`}>
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 -ml-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
          >
            <ArrowLeft size={24} strokeWidth={1.5} />
          </button>
          <div>
            <h1 className="text-sm font-black tracking-widest uppercase">Tag: {tag?.name || tagName}</h1>
            <p className="text-[10px] opacity-40 uppercase tracking-tighter">{tagPoems.length} Poems</p>
          </div>
        </div>
      </header>

      {/* Tag Hero */}
      <div className="max-w-2xl mx-auto px-4 pt-8">
        <div className="p-8 bg-gray-50 dark:bg-zinc-950 rounded-[40px] border border-gray-100 dark:border-zinc-900 relative overflow-hidden group mb-10 shadow-sm">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-8">
            <div className="w-24 h-24 rounded-3xl overflow-hidden bg-white dark:bg-black border border-gray-100 dark:border-zinc-800 shrink-0 shadow-sm">
              {tag?.coverImage ? (
                <img src={tag.coverImage} alt={tag.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-200 dark:text-zinc-800">
                  <Hash size={40} />
                </div>
              )}
            </div>
            <div>
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-2 leading-none">{tag?.name || tagName}</h2>
              <p className="text-sm text-gray-500 dark:text-zinc-500 font-medium italic leading-relaxed max-w-md">
                {tag?.description || `Exploring the theme of ${tagName.toLowerCase()} through community verse.`}
              </p>
              <div className="flex items-center gap-4 mt-4">
                 <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest opacity-40">
                  <Users size={12} />
                  {new Set(tagPoems.map(p => p.authorId)).size} Contributors
                </div>
              </div>
            </div>
          </div>
          <Hash className="absolute -bottom-10 -right-10 w-48 h-48 text-black/5 dark:text-white/5 rotate-12 group-hover:scale-110 transition-transform" />
        </div>

        {/* Feeds */}
        <div className="border-b border-gray-100 dark:border-zinc-900 mb-12">
          <div className="flex justify-between max-w-xl mx-auto pt-4">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-[10px] font-black tracking-[0.2em] transition-all relative uppercase ${
                  activeTab === tab ? "opacity-100" : "opacity-30 hover:opacity-60"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-0.5 bg-[#ff4d4d] rounded-full"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Poems List */}
        <div className="max-w-xl mx-auto space-y-16">
          {filteredPoems.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-xs font-black uppercase tracking-widest opacity-30 mb-4">No content in this tab</p>
              <p className="text-sm text-gray-400 font-medium italic">Try checking other tabs or be the first to tag a poem with "{tagName}"!</p>
            </div>
          ) : (
            filteredPoems.map((poem) => {
              const author = allPoets.find(ap => ap.id === poem.authorId);
              if (!author) return null;

                  return (
                    <div key={poem.id} className={`group border-b border-gray-50 dark:border-zinc-950 pb-12 last:border-0 ${poem.alignment === "center" ? "text-center" : "text-left"}`}>
                      <Link href={`/modern/poem/${poem.id}`}>
                        <h2 className="text-2xl font-[family-name:var(--font-medium-serif)] font-bold mb-6 hover:opacity-80 transition-opacity leading-tight">
                          {poem.title}
                        </h2>
                      </Link>
                        <Link href={`/modern/poem/${poem.id}`}>
                          <p className="text-lg font-[family-name:var(--font-medium-serif)] text-gray-800 dark:text-gray-200 mb-6 line-clamp-3 whitespace-pre-wrap leading-relaxed hover:opacity-80 transition-opacity">
                            {poem.excerpt}
                          </p>
                        </Link>

                      <div className="mt-4 flex items-center justify-between">
                        <Link 
                          href={`/modern/poem/${poem.id}`}
                          className="text-[#ff4d4d] font-bold text-sm hover:underline"
                        >
                          Read more
                        </Link>
                        
                        {poem.tags && poem.tags.length > 0 && (
                          <div className="flex gap-2">
                            {poem.tags.map(tag => (
                              <Link 
                                key={tag}
                                href={`/tag/${tag.toLowerCase()}`}
                                className="px-2 py-0.5 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-md text-[8px] font-black uppercase tracking-widest hover:border-[#ff4d4d] hover:text-[#ff4d4d] transition-all"
                              >
                                {tag}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between mt-10">
                        <Link href={`/modern/poet/${author.id}`} className="flex items-center space-x-3 group/author">
                        <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-100 dark:border-zinc-900 group-hover/author:scale-110 transition-transform shadow-sm">
                          <img src={author.avatar} alt={author.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="text-xs font-bold">{author.name}</p>
                          <p className="text-[9px] opacity-40 uppercase tracking-widest">{poem.time}</p>
                        </div>
                      </Link>
                      
                      <div className="flex items-center space-x-5">
                        <button 
                          onClick={() => handleLike(poem.id)}
                          className={`flex items-center gap-1.5 transition-colors ${poem.isLiked ? "text-[#ff4d4d]" : "opacity-40 hover:opacity-100"}`}
                        >
                          <Heart size={18} strokeWidth={2} fill={poem.isLiked ? "currentColor" : "none"} />
                          <span className="text-[10px] font-black">{poem.likes}</span>
                        </button>
                        <button className="opacity-40 hover:opacity-100 transition-colors flex items-center gap-1.5">
                          <MessageSquare size={18} strokeWidth={2} />
                          <span className="text-[10px] font-black">{poem.comments}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );

            })
          )}
        </div>
      </div>
    </div>
  );
}
