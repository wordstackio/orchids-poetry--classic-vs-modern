"use client";

import { useState } from "react";
import { 
  Heart, 
  MessageSquare, 
  PenTool, 
  MoreHorizontal,
  Ban,
  ShieldAlert
} from "lucide-react";
import Link from "next/link";
import { Poem, Poet } from "@/types";
import { useUser } from "@/context/UserContext";
import { useScrollHeader } from "@/hooks/useScrollHeader";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";

export default function ModernFeed() {
  const { blockedPoetIds, blockPoet, unblockPoet, reportPoet, following, allPoets, allPoems, updateGlobalPoem } = useUser();
  const [activeTab, setActiveTab] = useState("RECENT");
  const isVisible = useScrollHeader();
  
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState("");
  const [poetToReport, setPoetToReport] = useState<{id: string, name: string} | null>(null);

  const tabs = ["YOUR FEED", "RECENT", "FOLLOWING"];

  // Filter out blocked poets first
  const safetyFilteredPoems = allPoems.filter(p => !blockedPoetIds.includes(p.authorId));

  const getFilteredPoems = () => {
    let result = [...safetyFilteredPoems];

    if (activeTab === "FOLLOWING") {
      // Only show from followed poets
      result = result.filter(p => following.some(f => f.id === p.authorId));
      
      // Sort by recency, but with engagement boost
      // Boost: Each like counts as 1 hour, each comment as 2 hours for "recency"
      result.sort((a, b) => {
        const scoreA = new Date(a.createdAt).getTime() + (a.likes * 3600000) + (a.comments * 7200000);
        const scoreB = new Date(b.createdAt).getTime() + (b.likes * 3600000) + (b.comments * 7200000);
        return scoreB - scoreA;
      });
    } else if (activeTab === "RECENT") {
      // Pure recency
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (activeTab === "YOUR FEED") {
      // Pro poets only
      result = result.filter(p => {
        const author = allPoets.find(ap => ap.id === p.authorId);
        return author?.isPro;
      });
      
      // Diversity rule: Max 1 poem from the same poet
      const seenPoets = new Set();
      result = result.filter(p => {
        if (seenPoets.has(p.authorId)) return false;
        seenPoets.add(p.authorId);
        return true;
      });

      // Sort by engagement for "Your Feed"
      result.sort((a, b) => (b.likes + b.comments) - (a.likes + a.comments));
    }

    return result;
  };

  const filteredPoems = getFilteredPoems();

  const handleLike = (id: string) => {
    const poem = allPoems.find(p => p.id === id);
    if (!poem) return;
    
    const isLiked = !poem.isLiked;
    updateGlobalPoem(id, {
      isLiked,
      likes: isLiked ? poem.likes + 1 : poem.likes - 1
    });
  };

  const handleReportPoet = () => {
    if (poetToReport && reportReason.trim()) {
      reportPoet(poetToReport.id, poetToReport.name, reportReason);
      setIsReportModalOpen(false);
      setReportReason("");
      setPoetToReport(null);
      alert("Report submitted successfully.");
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white font-sans transition-colors duration-300">
      {/* Feed Filter Tabs */}
      <div className={`sticky top-[64px] z-30 bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-gray-100 dark:border-zinc-800 transition-all duration-500 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-[calc(100%+64px)]"}`}>
        <div className="max-w-xl mx-auto flex justify-between px-4 pt-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-xs font-bold tracking-[0.15em] transition-all relative ${
                activeTab === tab ? "opacity-100" : "opacity-40 hover:opacity-70"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-black dark:bg-white rounded-full animate-in fade-in duration-300"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Feed Content */}
      <main className="max-w-xl mx-auto px-4 py-12 pb-32">
        <div className="space-y-16">
          {filteredPoems.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-sm opacity-50 uppercase tracking-widest mb-4">No poems found</p>
              <p className="text-gray-400 dark:text-zinc-500">
                {activeTab === "FOLLOWING" 
                  ? "Follow some poets to see their latest work here." 
                  : activeTab === "YOUR FEED"
                  ? "Check back later for curated pro content."
                  : "Start writing your first poem to see it here!"}
              </p>
            </div>
          ) : (
            filteredPoems.map((poem) => {
            const author = allPoets.find(ap => ap.id === poem.authorId);
            if (!author) return null;

            return (
                <div 
                  key={poem.id} 
                  className={`group border-b border-gray-100 dark:border-zinc-900 pb-12 last:border-0 ${poem.alignment === "center" ? "text-center" : "text-left"}`}
                >
                    <Link href={`/modern/poem/${poem.id}`}>
                      <h2 className="text-2xl font-[family-name:var(--font-medium-serif)] font-bold mb-6 hover:opacity-80 transition-opacity">
                        {poem.title}
                      </h2>
                    </Link>
                    
                    <Link href={`/modern/poem/${poem.id}`}>
                      <div className="text-lg font-[family-name:var(--font-medium-serif)] text-gray-800 dark:text-gray-200 mb-6 whitespace-pre-wrap leading-relaxed hover:opacity-80 transition-opacity">
                        {poem.excerpt}
                      </div>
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
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-100 dark:border-zinc-800 group-hover/author:scale-110 transition-transform">
                      <img src={author.avatar} alt={author.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-sm font-medium flex items-center gap-1">
                        <span className="opacity-50 font-normal">by</span>
                        {author.name}
                      </p>
                      <p className="text-[10px] opacity-40 uppercase tracking-widest">{poem.time}</p>
                    </div>
                  </Link>
                  
                    <div className="flex items-center space-x-5 text-black dark:text-white">
                      <button 
                        onClick={() => handleLike(poem.id)}
                        className={`flex items-center gap-1.5 transition-colors ${poem.isLiked ? "text-[#ff4d4d]" : "hover:text-[#ff4d4d]"}`}
                      >
                        <Heart size={20} strokeWidth={1.5} fill={poem.isLiked ? "currentColor" : "none"} />
                        <span className="text-xs font-bold">{poem.likes}</span>
                      </button>
                        <button className="hover:text-[#ff4d4d] transition-colors flex items-center gap-1.5">
                          <MessageSquare size={20} strokeWidth={1.5} />
                          <span className="text-xs font-bold">{poem.comments}</span>
                        </button>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="hover:text-[#ff4d4d] transition-colors">
                              <MoreHorizontal size={20} strokeWidth={1.5} />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48 p-1 bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl shadow-xl z-50">
                            <DropdownMenuItem 
                              onClick={() => blockPoet(author.id, author.name)}
                              className="flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-900 rounded-xl transition-colors"
                            >
                              <Ban size={16} className="text-red-500" />
                              Block Poet
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => {
                                setPoetToReport({ id: author.id, name: author.name });
                                setIsReportModalOpen(true);
                              }}
                              className="flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-900 rounded-xl transition-colors text-red-500"
                            >
                              <ShieldAlert size={16} />
                              Report Poet
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </main>

        <Dialog open={isReportModalOpen} onOpenChange={setIsReportModalOpen}>
          <DialogContent className="max-w-md p-8 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-[32px] shadow-2xl z-[100]">
            <DialogHeader className="mb-6">
              <DialogTitle className="text-2xl font-black uppercase tracking-tighter">Report {poetToReport?.name}</DialogTitle>
              <DialogDescription className="text-xs font-bold uppercase tracking-widest opacity-40 mt-2">
                Help us keep WordStack a safe and respectful community.
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Reason for reporting</label>
                <textarea
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  placeholder="Tell us what's wrong..."
                  className="w-full h-32 p-4 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl text-sm focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition-all resize-none font-medium"
                />
              </div>
            </div>

            <DialogFooter className="mt-8 flex gap-3">
              <button
                onClick={() => setIsReportModalOpen(false)}
                className="flex-1 px-6 py-4 bg-gray-50 dark:bg-zinc-900 text-xs font-bold uppercase tracking-widest rounded-2xl hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleReportPoet}
                disabled={!reportReason.trim()}
                className="flex-1 px-6 py-4 bg-black dark:bg-white text-white dark:text-black text-xs font-bold uppercase tracking-widest rounded-2xl hover:opacity-80 disabled:opacity-20 transition-all shadow-lg"
              >
                Submit Report
              </button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* FAB */}

      <Link 
        href="/create"
        className="fixed bottom-24 md:bottom-10 right-6 md:right-10 w-16 h-16 bg-[#ff4d4d] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-[60] group"
      >
        <PenTool className="group-hover:rotate-12 transition-transform" size={28} />
      </Link>
    </div>
  );
}
