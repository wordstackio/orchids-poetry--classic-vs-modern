"use client";

import { useState } from "react";
import { useUser } from "@/context/UserContext";
import { 
  Zap, 
  Users, 
  Image as ImageIcon, 
  Link as LinkIcon, 
  Send,
  MoreHorizontal,
  Share2,
  Heart,
  MessageSquare,
  Ban,
  ShieldAlert
} from "lucide-react";
import Link from "next/link";
import { MOCK_POETS, PoetUpdate } from "@/types";
import { MOCK_UPDATES } from "@/lib/mock-updates";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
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

export default function UpdatesPage() {
  const [activeTab, setActiveTab] = useState("pros");
  const [updateText, setUpdateText] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const [linkLabel, setLinkLabel] = useState("");
  const [showImageInput, setShowImageInput] = useState(false);
  const [showLinkInput, setShowLinkInput] = useState(false);
  
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState("");
  const [poetToReport, setPoetToReport] = useState<{id: string, name: string} | null>(null);

  // In a real app, this would be the logged-in user from context
  const { isPro, blockedPoetIds, blockPoet, reportPoet } = useUser();
    const currentUser = MOCK_POETS["lee_creator"]; 
    const canPost = isPro;
  
    const filteredUpdates = MOCK_UPDATES.filter(u => !blockedPoetIds.includes(u.authorId));

    const handlePostUpdate = () => {
      // Mock posting logic
      setUpdateText("");
      setImageUrl("");
      setLinkUrl("");
      setLinkLabel("");
      setShowImageInput(false);
      setShowLinkInput(false);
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
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-300 pb-32 font-friendly">
      <main className="max-w-xl mx-auto px-4 pt-24">
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Updates</h1>
          <p className="text-sm opacity-40">Direct notes from your favorite poets</p>
        </header>

        {canPost && (
          <div className="mb-12 bg-gray-50 dark:bg-zinc-950 p-6 rounded-3xl border border-transparent hover:border-[#ff4d4d]/20 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <img src={currentUser.avatar} className="w-8 h-8 rounded-full" alt="" />
              <span className="text-xs font-semibold">Post an Update</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded-sm bg-[#ff4d4d] text-white font-bold uppercase tracking-widest ml-auto">Pro Feature</span>
            </div>
            <div className="space-y-4">
              <div className="relative">
                <Textarea 
                  placeholder="What's on your mind?" 
                  className="min-h-[100px] bg-white dark:bg-zinc-900 border-none rounded-2xl p-4 text-sm focus-visible:ring-1 focus-visible:ring-[#ff4d4d]"
                  value={updateText}
                  onChange={(e) => setUpdateText(e.target.value)}
                />
              </div>

              {showImageInput && (
                <div className="relative animate-in slide-in-from-top-2 duration-300">
                  <input 
                    type="text" 
                    placeholder="Paste image URL..." 
                    className="w-full bg-white dark:bg-zinc-900 border-none rounded-xl p-3 text-xs focus-visible:ring-1 focus-visible:ring-[#ff4d4d]"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                  />
                </div>
              )}

              {showLinkInput && (
                <div className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                  <input 
                    type="text" 
                    placeholder="Paste link URL..." 
                    className="w-full bg-white dark:bg-zinc-900 border-none rounded-xl p-3 text-xs focus-visible:ring-1 focus-visible:ring-[#ff4d4d]"
                    value={linkUrl}
                    onChange={(e) => setLinkUrl(e.target.value)}
                  />
                  <input 
                    type="text" 
                    placeholder="Link label (e.g. Join the Workshop)" 
                    className="w-full bg-white dark:bg-zinc-900 border-none rounded-xl p-3 text-xs focus-visible:ring-1 focus-visible:ring-[#ff4d4d]"
                    value={linkLabel}
                    onChange={(e) => setLinkLabel(e.target.value)}
                  />
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className={`rounded-xl transition-colors ${showImageInput ? 'text-[#ff4d4d] bg-[#ff4d4d]/10' : 'hover:text-[#ff4d4d]'}`}
                  onClick={() => setShowImageInput(!showImageInput)}
                >
                  <ImageIcon size={18} />
                </Button>
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className={`rounded-xl transition-colors ${showLinkInput ? 'text-[#ff4d4d] bg-[#ff4d4d]/10' : 'hover:text-[#ff4d4d]'}`}
                  onClick={() => setShowLinkInput(!showLinkInput)}
                >
                  <LinkIcon size={18} />
                </Button>
              </div>
              <Button 
                onClick={handlePostUpdate}
                className="rounded-xl bg-black dark:bg-white text-white dark:text-black hover:bg-[#ff4d4d] dark:hover:bg-[#ff4d4d] px-6 text-xs font-bold"
              >
                Share Update
              </Button>
            </div>
          </div>
        )}

        <Tabs defaultValue="pros" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="w-full bg-transparent border-b border-gray-100 dark:border-zinc-900 rounded-none h-12 p-0 mb-8">
            <TabsTrigger 
              value="pros" 
              className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-[#ff4d4d] data-[state=active]:bg-transparent data-[state=active]:text-[#ff4d4d] text-sm font-semibold"
            >
              <Zap size={14} className="mr-2" />
              The Pros
            </TabsTrigger>
            <TabsTrigger 
              value="following" 
              className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-[#ff4d4d] data-[state=active]:bg-transparent data-[state=active]:text-[#ff4d4d] text-sm font-semibold"
            >
              <Users size={14} className="mr-2" />
              Following
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pros" className="space-y-8 mt-0">
            {filteredUpdates.map((update) => {
              const author = MOCK_POETS[update.authorId];
              if (!author) return null;
              return (
                <article key={update.id} className="group border-b border-gray-50 dark:border-zinc-950 pb-8 last:border-0">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <img src={author.avatar} className="w-10 h-10 rounded-full border border-gray-100 dark:border-zinc-900" alt="" />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-bold">{author.name}</span>
                          {author.isPro && <Zap size={12} className="fill-[#ff4d4d] text-[#ff4d4d]" />}
                        </div>
                        <span className="text-[10px] opacity-40 font-medium uppercase tracking-wider">{update.time}</span>
                      </div>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button size="icon" variant="ghost" className="rounded-full opacity-30 hover:opacity-100">
                            <MoreHorizontal size={18} />
                          </Button>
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

                  
                    <div className="pl-[52px]">
                      <Link href={`/updates/${update.id}`} className="block">
                        <p className="text-sm leading-relaxed mb-4 opacity-80 group-hover:opacity-100 transition-opacity">{update.content}</p>
                      </Link>
                      
                      {update.image && (
                        <Link href={`/updates/${update.id}`} className="block mb-4 rounded-2xl overflow-hidden border border-gray-100 dark:border-zinc-900">
                          <img src={update.image} className="w-full aspect-video object-cover" alt="" />
                        </Link>
                      )}

                      {update.link && (
                        <a 
                          href={update.link.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-4 bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-transparent hover:border-[#ff4d4d]/30 transition-all mb-4"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#ff4d4d]/10 flex items-center justify-center text-[#ff4d4d]">
                              <LinkIcon size={18} />
                            </div>
                            <div>
                              <p className="text-[9px] font-bold uppercase tracking-wider text-[#ff4d4d] mb-0.5">External Link</p>
                              <p className="text-sm font-bold">{update.link.label}</p>
                            </div>
                          </div>
                        </a>
                      )}

                      <div className="flex items-center gap-6 mt-6">
                        <button className="flex items-center gap-2 text-xs font-bold opacity-30 hover:opacity-100 hover:text-[#ff4d4d] transition-all">
                          <Heart size={18} strokeWidth={1.5} />
                          <span>24</span>
                        </button>
                        <Link href={`/updates/${update.id}`} className="flex items-center gap-2 text-xs font-bold opacity-30 hover:opacity-100 hover:text-[#ff4d4d] transition-all">
                          <MessageSquare size={18} strokeWidth={1.5} />
                          <span>12</span>
                        </Link>
                        <button className="flex items-center gap-2 text-xs font-bold opacity-30 hover:opacity-100 hover:text-[#ff4d4d] transition-all">
                          <Share2 size={18} strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>

                </article>
              );
            })}
          </TabsContent>

          <TabsContent value="following" className="mt-0">
            <div className="py-20 text-center">
              <div className="w-16 h-16 rounded-full bg-gray-50 dark:bg-zinc-900 flex items-center justify-center mx-auto mb-6">
                <Users size={24} className="opacity-20" />
              </div>
              <h3 className="text-sm font-bold mb-2">No following updates</h3>
              <p className="text-xs opacity-40 max-w-[240px] mx-auto">Follow your favorite poets to see their personal updates here.</p>
            </div>
          </TabsContent>
        </Tabs>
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
    </div>
  );
}
