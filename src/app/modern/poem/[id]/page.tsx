"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import { 
  ArrowLeft, 
  Heart, 
  MessageSquare, 
  MessageCircleOff,
  Bookmark,
  Share2,
  MoreHorizontal,
  Zap,
  Send,
  CornerDownRight,
  Pin,
  Trash2,
  Ban,
  ShieldAlert
} from "lucide-react";
import Link from "next/link";
import { MOCK_POETS, MOCK_POEMS, Poet, Poem } from "@/types";
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useUser } from "@/context/UserContext";
import { useScrollHeader } from "@/hooks/useScrollHeader";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";

interface Comment {
  id: string;
  userName: string;
  userAvatar: string;
  text: string;
  time: string;
  reply?: string;
}

const MOCK_COMMENTS: Comment[] = [
  {
    id: "c1",
    userName: "Alex Rivera",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    text: "This resonates so deeply with my own journey. Thank you for sharing.",
    time: "2h ago",
    reply: "I'm glad you found yourself in these lines, Alex. Keep moving forward."
  },
  {
    id: "c2",
    userName: "Sarah J.",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    text: "The imagery of the light dancing through the gray is just beautiful.",
    time: "5h ago"
  }
];

export default function PoemDetail() {
  const { isPro, savePoem, removePoem, isPoemSaved, myPoems, updateMyProfile, allPoets, deletePoem, blockPoet, reportPoet } = useUser();
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  
  const poemFromData = MOCK_POEMS.find(p => p.id === id);
  // Check if this is one of the user's poems in context (for dashboard overrides)
  const myPoemOverride = myPoems.find(p => p.id === id);
  
  const poem = myPoemOverride ? { ...poemFromData, ...myPoemOverride } : poemFromData;
  const poet = poem?.authorId ? allPoets.find(p => p.id === poem.authorId) ?? MOCK_POETS[poem.authorId] ?? null : null;

  const currentUserId = isPro ? "lee_creator" : "liz_poet";
  const isOwnPoem = poem?.authorId === currentUserId;
  const isPinned = poet?.pinnedPoemId === id;

  const [isLiked, setIsLiked] = useState(poem?.isLiked || false);
  const [likes, setLikes] = useState(poem?.likes || 0);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState<Comment[]>(MOCK_COMMENTS);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState("");

  const handlePin = () => {
    if (!isPro) {
      router.push('/upgrade');
      return;
    }
    updateMyProfile({ pinnedPoemId: isPinned ? "" : id });
    alert(isPinned ? "Poem unpinned from profile." : "Poem pinned to profile!");
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this poem? This cannot be undone.")) {
      deletePoem(id);
      router.push('/dashboard/poems');
    }
  };

  const handleBlockPoet = () => {
    if (!poet) return;
    blockPoet(poet.id, poet.name);
    router.back();
  };

  const handleReportPoet = () => {
    if (reportReason.trim() && poet) {
      reportPoet(poet.id, poet.name, reportReason);
      setIsReportModalOpen(false);
      setReportReason("");
      alert("Report submitted successfully.");
    }
  };

  const commentsEnabled = poem?.commentsEnabled !== false;
  const isSaved = isPoemSaved(id);
  const isVisible = useScrollHeader();

  const handleToggleSave = () => {
    if (isSaved) {
      removePoem(id);
    } else if (poem) {
      savePoem({
        id: poem.id,
        title: poem.title,
          preview: poem.excerpt ?? "",
        href: `/modern/poem/${poem.id}`
      });
    }
  };

  // Get 2 random highlighted poems, excluding current
  const highlightedPoems = useMemo(() => {
    return MOCK_POEMS
      .filter(p => p.isHighlighted && p.id !== id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 2);
  }, [id]);

  const handleLike = () => {
    const nextLiked = !isLiked;
    setIsLiked(nextLiked);
    setLikes(prev => nextLiked ? prev + 1 : prev - 1);
  };

  const handleSendComment = () => {
    if (!commentText.trim()) return;
    
    const newComment: Comment = {
      id: Math.random().toString(36).substr(2, 9),
      userName: "You",
      userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=You",
      text: commentText,
      time: "Just now"
    };
    
    setComments([newComment, ...comments]);
    setCommentText("");
  };

  const handleShare = async () => {
    if (!poem) return;
    const shareData = {
      title: poem.title,
      text: `Read "${poem.title}" by ${poet?.name} on WordStack`,
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          console.error("Error sharing:", err);
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareData.url);
        alert("Link copied to clipboard!");
      } catch (err) {
        console.error("Clipboard error:", err);
      }
    }
  };

  if (!poem || !poet) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-serif mb-4">Poem not found.</p>
          <button 
            onClick={() => router.back()}
            className="text-blue-500 hover:underline"
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-300">
      {/* Detail Header */}
      <header className={`sticky top-[64px] z-30 bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-gray-100 dark:border-zinc-900 px-4 py-3 transition-all duration-500 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-[calc(100%+64px)]"}`}>
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <button 
            onClick={() => router.back()}
            className="p-2 -ml-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
          >
            <ArrowLeft size={24} strokeWidth={1.5} />
          </button>
          <h2 className="text-sm font-bold tracking-widest uppercase">Poem</h2>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-2 -mr-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
                <MoreHorizontal size={24} strokeWidth={1.5} />
              </button>
            </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 p-1 bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl shadow-xl">
                {isOwnPoem && (
                  <>
                    <DropdownMenuItem 
                      onClick={handlePin}
                      className="flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-900 rounded-xl transition-colors"
                    >
                      <Pin size={16} className={isPinned ? "fill-current" : ""} />
                      {isPinned ? "Unpin Poem" : "Pin to Profile"}
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={handleDelete}
                      className="flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-900 rounded-xl transition-colors text-red-500"
                    >
                      <Trash2 size={16} />
                      Delete Poem
                    </DropdownMenuItem>
                  </>
                )}
                <DropdownMenuItem 
                  onClick={handleShare}
                  className="flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-900 rounded-xl transition-colors"
                >
                  <Share2 size={16} />
                  Share Poem
                </DropdownMenuItem>
                {!isOwnPoem && (
                  <>
                    <DropdownMenuItem 
                      onClick={handleBlockPoet}
                      className="flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-900 rounded-xl transition-colors"
                    >
                      <Ban size={16} className="text-red-500" />
                      Block Poet
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => setIsReportModalOpen(true)}
                      className="flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-900 rounded-xl transition-colors text-red-500"
                    >
                      <ShieldAlert size={16} />
                      Report Poet
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 py-12 pb-32">
        {/* Poet Info */}
        <div className="flex items-center justify-between mb-12">
          <Link href={`/modern/poet/${poet.id}`} className="flex items-center space-x-3 group">
            <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-100 dark:border-zinc-800 group-hover:scale-105 transition-transform">
              <img src={poet.avatar} alt={poet.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="font-bold flex items-center gap-1">
                {poet.name}
              </p>
              <p className="text-xs opacity-40">{poet.handle}</p>
            </div>
          </Link>
          <button className="px-5 py-1.5 rounded-full border border-black dark:border-white text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all">
            Follow
          </button>
        </div>

          {/* Poem Content */}
            <article className={poem.alignment === "center" ? "text-center" : "text-left"}>
              <h1 className="text-4xl md:text-5xl font-[family-name:var(--font-medium-serif)] font-bold mb-10 leading-tight">
                {poem.title}
              </h1>
                <div 
                  className="poem-content text-xl md:text-2xl text-gray-800 dark:text-gray-200"
                  dangerouslySetInnerHTML={{ __html: poem.content }}
                />

              {/* Tags */}
            {poem.tags && poem.tags.length > 0 && (
              <div className="mt-12 flex flex-wrap gap-2">
                {poem.tags.map(tag => (
                  <Link 
                    key={tag}
                    href={`/tag/${tag.toLowerCase()}`}
                    className="px-4 py-2 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-full text-[10px] font-black uppercase tracking-widest hover:border-[#ff4d4d] hover:text-[#ff4d4d] transition-all group"
                  >
                    <span className="opacity-40 group-hover:opacity-100 mr-1">#</span>
                    {tag}
                  </Link>
                ))}
              </div>
            )}

              {/* Copyright Block for Pro Poets */}
              {poet.isPro && (
                <div className="mt-24 text-center select-none">
                  <div className="opacity-10 mb-6 tracking-tighter">────────────</div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold uppercase tracking-[0.2em]">{poet.name}</p>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Verified Pro Poet</p>
                    <p className="text-[10px] opacity-30 uppercase tracking-widest font-bold">
                      © {new Date().getFullYear()} — All Rights Reserved
                    </p>
                  </div>
                  <div className="opacity-10 mt-6 tracking-tighter">────────────</div>
                </div>
              )}
            </article>



        {/* Interactions */}
        <div className="mt-20 flex items-center justify-between pt-8 border-t border-gray-100 dark:border-zinc-900">
          <div className="flex items-center space-x-8">
            <button 
              onClick={handleLike}
              className={`flex items-center space-x-2 transition-colors ${isLiked ? "text-[#ff4d4d]" : "hover:text-[#ff4d4d]"}`}
            >
              <Heart size={24} strokeWidth={1.5} fill={isLiked ? "currentColor" : "none"} />
              <span className="text-xs font-bold">{likes}</span>
            </button>
            <Sheet>
              <SheetTrigger asChild disabled={!commentsEnabled}>
                <button className={`flex items-center space-x-2 transition-colors ${!commentsEnabled ? "opacity-20 cursor-not-allowed" : "hover:text-[#ff4d4d]"}`}>
                  <MessageSquare size={24} strokeWidth={1.5} />
                  <span className="text-xs font-bold">{commentsEnabled ? comments.length : 0}</span>
                </button>
              </SheetTrigger>
              {commentsEnabled && (
                <SheetContent side="bottom" className="h-[80vh] sm:h-[60vh] rounded-t-3xl border-t border-gray-100 dark:border-zinc-800 p-0 flex flex-col">
                  <SheetHeader className="p-6 border-b border-gray-100 dark:border-zinc-900">
                    <SheetTitle className="text-xs font-black uppercase tracking-[0.2em]">Comments</SheetTitle>
                  </SheetHeader>
                  <div className="flex-1 overflow-y-auto p-6 space-y-8">
                    {comments.map((c) => (
                      <div key={c.id} className="space-y-4">
                        <div className="flex items-start gap-3">
                          <img src={c.userAvatar} className="w-8 h-8 rounded-full" alt="" />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs font-bold">{c.userName}</span>
                              <span className="text-[10px] opacity-30 uppercase font-bold">{c.time}</span>
                            </div>
                            <p className="text-sm leading-relaxed opacity-70">{c.text}</p>
                          </div>
                        </div>
                        {c.reply && (
                          <div className="pl-11 flex items-start gap-3">
                            <div className="mt-1">
                              <CornerDownRight size={14} className="opacity-20" />
                            </div>
                            <div className="flex-1 bg-gray-50 dark:bg-zinc-950 p-4 rounded-2xl">
                              <div className="flex items-center gap-2 mb-1">
                                <img src={poet.avatar} className="w-5 h-5 rounded-full" alt="" />
                                <span className="text-[10px] font-black uppercase tracking-widest">{poet.name}</span>
                                <span className="text-[9px] px-1.5 py-0.5 rounded-sm bg-black text-white dark:bg-white dark:text-black font-black uppercase tracking-widest">Poet</span>
                              </div>
                              <p className="text-sm leading-relaxed opacity-60 italic">{c.reply}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="p-6 bg-white dark:bg-black border-t border-gray-100 dark:border-zinc-900 pb-10">
                    <div className="relative">
                      <Textarea 
                        placeholder="Write a comment..." 
                        className="min-h-[100px] rounded-2xl bg-gray-50 dark:bg-zinc-900 border-none focus-visible:ring-1 focus-visible:ring-[#ff4d4d] p-4 text-sm"
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                      />
                      <Button 
                        size="icon"
                        onClick={handleSendComment}
                        className="absolute bottom-3 right-3 rounded-xl bg-black dark:bg-white text-white dark:text-black hover:bg-[#ff4d4d] dark:hover:bg-[#ff4d4d] transition-colors"
                      >
                        <Send size={18} />
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              )}
            </Sheet>
            <button 
              onClick={handleShare}
              className="hover:text-[#ff4d4d] transition-colors"
            >
              <Share2 size={24} strokeWidth={1.5} />
            </button>
          </div>
            <button 
              onClick={handleToggleSave}
              className={`transition-colors ${isSaved ? "text-[#ff4d4d]" : "hover:text-[#ff4d4d]"}`}
            >
              <Bookmark size={24} strokeWidth={1.5} fill={isSaved ? "currentColor" : "none"} />
            </button>
        </div>

        {/* Inline Comment Section */}
        <div className="mt-16 bg-gray-50 dark:bg-zinc-950 p-6 rounded-3xl">
          {commentsEnabled ? (
            <>
              <h3 className="text-xs font-black uppercase tracking-widest mb-6 opacity-40">Leave a note for the poet</h3>
              <div className="relative">
                <Textarea 
                  placeholder="Write something..." 
                  className="min-h-[120px] rounded-2xl bg-white dark:bg-zinc-900 border-none focus-visible:ring-1 focus-visible:ring-[#ff4d4d] p-4 text-sm"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                />
                <Button 
                  onClick={handleSendComment}
                  className="mt-4 w-full rounded-2xl bg-black dark:bg-white text-white dark:text-black hover:bg-[#ff4d4d] dark:hover:bg-[#ff4d4d] transition-all py-6 text-xs font-black uppercase tracking-[0.2em]"
                >
                  Post Comment
                </Button>
              </div>
              
              <div className="mt-8 pt-8 border-t border-gray-100 dark:border-zinc-900">
                <Sheet>
                  <SheetTrigger asChild>
                    <button className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40 hover:opacity-100 transition-opacity">
                      View all {comments.length} comments →
                    </button>
                  </SheetTrigger>
                  <SheetContent side="bottom" className="h-[80vh] sm:h-[60vh] rounded-t-3xl border-t border-gray-100 dark:border-zinc-800 p-0 flex flex-col">
                    <SheetHeader className="p-6 border-b border-gray-100 dark:border-zinc-900">
                      <SheetTitle className="text-xs font-black uppercase tracking-[0.2em]">Comments</SheetTitle>
                    </SheetHeader>
                    <div className="flex-1 overflow-y-auto p-6 space-y-8">
                      {comments.map((c) => (
                        <div key={c.id} className="space-y-4">
                          <div className="flex items-start gap-3">
                            <img src={c.userAvatar} className="w-8 h-8 rounded-full" alt="" />
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-bold">{c.userName}</span>
                                <span className="text-[10px] opacity-30 uppercase font-bold">{c.time}</span>
                              </div>
                              <p className="text-sm leading-relaxed opacity-70">{c.text}</p>
                            </div>
                          </div>
                          {c.reply && (
                            <div className="pl-11 flex items-start gap-3">
                              <div className="mt-1">
                                <CornerDownRight size={14} className="opacity-20" />
                              </div>
                              <div className="flex-1 bg-gray-50 dark:bg-zinc-950 p-4 rounded-2xl">
                                <div className="flex items-center gap-2 mb-1">
                                  <img src={poet.avatar} className="w-5 h-5 rounded-full" alt="" />
                                  <span className="text-[10px] font-black uppercase tracking-widest">{poet.name}</span>
                                  <span className="text-[9px] px-1.5 py-0.5 rounded-sm bg-black text-white dark:bg-white dark:text-black font-black uppercase tracking-widest">Poet</span>
                                </div>
                                <p className="text-sm leading-relaxed opacity-60 italic">{c.reply}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="p-6 bg-white dark:bg-black border-t border-gray-100 dark:border-zinc-900 pb-10">
                      <div className="relative">
                        <Textarea 
                          placeholder="Write a comment..." 
                          className="min-h-[100px] rounded-2xl bg-gray-50 dark:bg-zinc-900 border-none focus-visible:ring-1 focus-visible:ring-[#ff4d4d] p-4 text-sm"
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                        />
                        <Button 
                          size="icon"
                          onClick={handleSendComment}
                          className="absolute bottom-3 right-3 rounded-xl bg-black dark:bg-white text-white dark:text-black hover:bg-[#ff4d4d] dark:hover:bg-[#ff4d4d] transition-colors"
                        >
                          <Send size={18} />
                        </Button>
                      </div>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </>
          ) : (
            <div className="py-8 text-center">
              <MessageCircleOff className="w-10 h-10 text-gray-200 dark:text-zinc-800 mx-auto mb-4" />
              <p className="text-xs font-black uppercase tracking-widest text-gray-400">Commenting turned off by poet</p>
            </div>
          )}
        </div>

        {/* Highlighted Poems Section (For Pro) */}
        <div className="mt-24 border-t border-gray-100 dark:border-zinc-900 pt-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2">
              <Zap size={14} className="fill-[#ff4d4d] text-[#ff4d4d]" />
              Highlighted Poems
            </h3>
            <span className="text-[9px] font-bold uppercase tracking-widest opacity-20">Pro Showcase</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {highlightedPoems.map(hPoem => {
              const hAuthor = MOCK_POETS[hPoem.authorId];
              return (
                <Link key={hPoem.id} href={`/modern/poem/${hPoem.id}`} className="block group">
                  <div className="h-full p-6 bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-transparent hover:border-[#ff4d4d]/30 transition-all">
                      <h4 className="text-xl font-[family-name:var(--font-medium-serif)] font-bold mb-4 line-clamp-1 group-hover:text-[#ff4d4d] transition-colors">
                        {hPoem.title}
                      </h4>
                      <p className="text-sm font-[family-name:var(--font-medium-serif)] opacity-50 line-clamp-3 mb-6 leading-relaxed">
                      {hPoem.excerpt}
                    </p>
                    <div className="flex items-center gap-2">
                      <img src={hAuthor.avatar} className="w-6 h-6 rounded-full" alt="" />
                      <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">{hAuthor.name}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
        </main>

      <Dialog open={isReportModalOpen} onOpenChange={setIsReportModalOpen}>
        <DialogContent className="max-w-md p-8 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-[32px] shadow-2xl z-[100]">
          <DialogHeader className="mb-6">
            <DialogTitle className="text-2xl font-black uppercase tracking-tighter">Report {poet?.name}</DialogTitle>
            <DialogDescription className="text-xs font-bold uppercase tracking-widest opacity-40 mt-2">
              Help us keep WordStack a safe and respectful community.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Reason for reporting</label>
            <textarea
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              placeholder="Tell us what's wrong..."
              className="w-full h-32 p-4 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl text-sm focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition-all resize-none font-medium"
            />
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

