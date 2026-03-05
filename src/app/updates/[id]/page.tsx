"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useUser } from "@/context/UserContext";
import { useScrollHeader } from "@/hooks/useScrollHeader";
import { 
  ArrowLeft, 
  Heart, 
  MessageSquare, 
  Share2,
  MoreHorizontal,
  Zap,
  Send,
  Link as LinkIcon,
  CornerDownRight
} from "lucide-react";
import Link from "next/link";
import { MOCK_POETS, UpdateComment } from "@/types";
import { MOCK_UPDATES, MOCK_UPDATE_COMMENTS } from "@/lib/mock-updates";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function UpdateDetail() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { isPro } = useUser();
  const isVisible = useScrollHeader();
  
  const update = MOCK_UPDATES.find(u => u.id === id);
  const author = update ? MOCK_POETS[update.authorId] : null;

  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(24);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState<UpdateComment[]>(
    MOCK_UPDATE_COMMENTS.filter(c => c.updateId === id)
  );
  const [replyToId, setReplyToId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");

  // In a real app, this would be the logged-in user from context
  const currentUser = MOCK_POETS["lee_creator"]; 
  const isAuthor = author?.id === currentUser.id;
  // Rule: Only the author (if Pro) can reply to readers
  const canReply = isAuthor && isPro;

  const handleLike = () => {
    const nextLiked = !isLiked;
    setIsLiked(nextLiked);
    setLikes(prev => nextLiked ? prev + 1 : prev - 1);
  };

  const handleSendComment = () => {
    if (!commentText.trim()) return;
    
    const newComment: UpdateComment = {
      id: Math.random().toString(36).substr(2, 9),
      updateId: id,
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      content: commentText,
      time: "Just now",
      isPoetReply: false
    };
    
    setComments([...comments, newComment]);
    setCommentText("");
  };

  const handleSendReply = (parentId: string) => {
    if (!replyText.trim()) return;

    const newReply: UpdateComment = {
      id: Math.random().toString(36).substr(2, 9),
      updateId: id,
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      content: replyText,
      time: "Just now",
      isPoetReply: true,
      parentId: parentId
    };

    setComments([...comments, newReply]);
    setReplyText("");
    setReplyToId(null);
  };

    if (!update || !author) {
      return (
        <div className="min-h-screen flex items-center justify-center font-friendly">
          <div className="text-center">
            <p className="text-2xl mb-4">Update not found.</p>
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
      <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-300 pb-32 font-friendly">
        {/* Detail Header */}
      <div className={`sticky top-[64px] z-30 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-100 dark:border-zinc-900 px-4 py-4 transition-all duration-500 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-[calc(100%+64px)]"}`}>
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <button 
            onClick={() => router.back()}
            className="flex items-center gap-2 text-xs font-bold opacity-40 hover:opacity-100 transition-opacity"
          >
            <ArrowLeft size={16} />
            Back
          </button>
          <span className="text-[10px] font-bold uppercase tracking-wider opacity-30">Poet Update</span>
          <button className="opacity-20 hover:opacity-100 transition-opacity">
            <MoreHorizontal size={18} />
          </button>
        </div>
      </div>

      <main className="max-w-xl mx-auto px-4 py-12">
        <article className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <Link href={`/modern/poet/${author.id}`}>
              <img src={author.avatar} className="w-14 h-14 rounded-full border border-gray-100 dark:border-zinc-900" alt="" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold tracking-tight">{author.name}</span>
                {author.isPro && <Zap size={14} className="fill-[#ff4d4d] text-[#ff4d4d]" />}
              </div>
              <span className="text-[10px] opacity-40 font-bold uppercase tracking-widest">{update.time}</span>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-xl leading-relaxed opacity-90 font-medium">{update.content}</p>
            
            {update.image && (
              <div className="rounded-[2.5rem] overflow-hidden border border-gray-100 dark:border-zinc-900 shadow-2xl shadow-[#ff4d4d]/5">
                <img src={update.image} className="w-full object-cover" alt="" />
              </div>
            )}

            {update.link && (
              <a 
                href={update.link.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between p-8 bg-gray-50 dark:bg-zinc-950 rounded-[2rem] border border-transparent hover:border-[#ff4d4d]/30 transition-all group"
              >
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-[#ff4d4d]/10 flex items-center justify-center text-[#ff4d4d] group-hover:scale-110 transition-transform">
                    <LinkIcon size={28} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#ff4d4d] mb-1">Featured Link</p>
                    <p className="text-lg font-bold">{update.link.label}</p>
                  </div>
                </div>
              </a>
            )}
          </div>

          <div className="flex items-center gap-10 mt-12 py-8 border-y border-gray-50 dark:border-zinc-950">
            <button 
              onClick={handleLike}
              className={`flex items-center gap-3 text-sm font-bold transition-all ${isLiked ? "text-[#ff4d4d]" : "opacity-30 hover:opacity-100"}`}
            >
              <Heart size={24} strokeWidth={1.5} fill={isLiked ? "currentColor" : "none"} />
              <span>{likes}</span>
            </button>
            <div className="flex items-center gap-3 text-sm font-bold opacity-30">
              <MessageSquare size={24} strokeWidth={1.5} />
              <span>{comments.length}</span>
            </div>
            <button className="flex items-center gap-3 text-sm font-bold opacity-30 hover:opacity-100 transition-all ml-auto">
              <Share2 size={24} strokeWidth={1.5} />
            </button>
          </div>
        </article>

        <section className="space-y-12">
          <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-20 text-center">Interactions</h3>

          <div className="space-y-10">
            {comments.filter(c => !c.isPoetReply).map((comment) => (
              <div key={comment.id} className="space-y-6">
                <div className="flex items-start gap-4">
                  <img src={comment.userAvatar} className="w-11 h-11 rounded-full bg-gray-50 dark:bg-zinc-900" alt="" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-bold tracking-tight">{comment.userName}</span>
                      <span className="text-[9px] opacity-30 uppercase font-bold tracking-wider">{comment.time}</span>
                    </div>
                    <p className="text-sm leading-relaxed opacity-70">{comment.content}</p>
                    
                    {canReply && !comments.some(c => c.parentId === comment.id) && (
                      <button 
                        onClick={() => setReplyToId(comment.id)}
                        className="mt-4 text-[9px] font-bold uppercase tracking-wider text-[#ff4d4d] hover:underline flex items-center gap-2"
                      >
                        <CornerDownRight size={12} />
                        Respond as Poet
                      </button>
                    )}
                  </div>
                </div>

                {/* Poet Replies - The "Thread" */}
                {comments.filter(c => c.parentId === comment.id).map(reply => (
                  <div key={reply.id} className="pl-14 flex items-start gap-4">
                    <div className="flex-1 bg-[#ff4d4d]/5 dark:bg-[#ff4d4d]/10 p-6 rounded-[2rem] border border-[#ff4d4d]/10 transition-all">
                      <div className="flex items-center gap-3 mb-3">
                        <img src={reply.userAvatar} className="w-7 h-7 rounded-full border border-[#ff4d4d]/20" alt="" />
                        <span className="text-xs font-bold">{reply.userName}</span>
                        <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#ff4d4d] text-white font-bold uppercase tracking-wider">Poet</span>
                        <span className="text-[9px] opacity-30 uppercase font-bold ml-auto">{reply.time}</span>
                      </div>
                      <p className="text-sm leading-relaxed opacity-80 italic font-medium">"{reply.content}"</p>
                    </div>
                  </div>
                ))}

                {/* Reply Input Area */}
                {replyToId === comment.id && (
                  <div className="pl-14 animate-in slide-in-from-top-2 duration-300">
                    <div className="relative">
                      <Textarea 
                        placeholder={`Message ${comment.userName}...`}
                        className="min-h-[120px] rounded-[1.5rem] bg-gray-50 dark:bg-zinc-900 border-none focus-visible:ring-1 focus-visible:ring-[#ff4d4d] p-5 text-sm"
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        autoFocus
                      />
                      <div className="mt-3 flex items-center justify-end gap-3">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="rounded-full text-[9px] font-bold uppercase tracking-widest h-10 px-6"
                          onClick={() => setReplyToId(null)}
                        >
                          Cancel
                        </Button>
                        <Button 
                          onClick={() => handleSendReply(comment.id)}
                          className="rounded-full bg-black dark:bg-white text-white dark:text-black hover:bg-[#ff4d4d] dark:hover:bg-[#ff4d4d] h-10 px-6 text-[9px] font-bold uppercase tracking-widest"
                        >
                          Send Response
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 pt-12 border-t border-gray-50 dark:border-zinc-950">
            <div className="bg-gray-50 dark:bg-zinc-950 p-8 rounded-[2.5rem] border border-transparent hover:border-[#ff4d4d]/10 transition-all">
              <h4 className="text-[10px] font-bold uppercase tracking-widest mb-8 opacity-40">Add your voice</h4>
              <div className="relative">
                <Textarea 
                  placeholder="Share your thoughts with the poet..." 
                  className="min-h-[140px] rounded-[1.5rem] bg-white dark:bg-zinc-900 border-none focus-visible:ring-1 focus-visible:ring-[#ff4d4d] p-6 text-sm"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                />
                <Button 
                  onClick={handleSendComment}
                  className="mt-6 w-full rounded-[1.5rem] bg-black dark:bg-white text-white dark:text-black hover:bg-[#ff4d4d] dark:hover:bg-[#ff4d4d] transition-all h-16 text-[10px] font-bold uppercase tracking-wider"
                >
                  Post Comment
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
