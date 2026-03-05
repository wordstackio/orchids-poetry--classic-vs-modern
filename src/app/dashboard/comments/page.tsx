"use client";

import { useUser } from "@/context/UserContext";
import { 
  MessageCircle, 
  Trash2, 
  Lock,
  Zap,
  ChevronRight,
  ShieldCheck
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

function relativeTime(timestamp: string) {
  const diff = Date.now() - new Date(timestamp).getTime();
  const m = Math.floor(diff / 60000);
  const h = Math.floor(diff / 3600000);
  const d = Math.floor(diff / 86400000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m`;
  if (h < 24) return `${h}h`;
  if (d < 7) return `${d}d`;
  return new Date(timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function CommunityPage() {
  const { 
    isPro, 
    poemComments, 
    updateComments, 
    deletePoemComment, 
    deleteUpdateComment 
  } = useUser();
  const [activeTab, setActiveTab] = useState<"poems" | "updates">("poems");

  return (
    <div className="space-y-8 font-friendly">
      <div>
        <h2 className="text-3xl font-black text-black dark:text-white uppercase tracking-tighter mb-2">Community Insights</h2>
        <p className="text-gray-500 dark:text-zinc-500 text-sm font-medium italic leading-relaxed">
          Manage interactions across your work. Keep the conversation respectful.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 p-1.5 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl w-full max-w-sm">
        <button
          onClick={() => setActiveTab("poems")}
          className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl transition-all ${
            activeTab === "poems" 
              ? "bg-white dark:bg-black shadow-sm text-black dark:text-white" 
              : "text-gray-400 hover:text-black dark:hover:text-white"
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          <span className="text-[10px] font-black uppercase tracking-widest">Poem Interactions</span>
        </button>
        <button
          onClick={() => setActiveTab("updates")}
          className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl transition-all ${
            activeTab === "updates" 
              ? "bg-white dark:bg-black shadow-sm text-black dark:text-white" 
              : "text-gray-400 hover:text-black dark:hover:text-white"
          }`}
        >
          <Zap className="w-4 h-4" />
          <span className="text-[10px] font-black uppercase tracking-widest">Update Feedback</span>
        </button>
      </div>

      {/* Content */}
      {activeTab === "updates" && !isPro ? (
        <div className="p-12 text-center bg-zinc-900 dark:bg-zinc-950 rounded-[40px] border border-gray-100 dark:border-zinc-900 relative overflow-hidden group">
          <Zap className="w-12 h-12 text-[#ff4d4d] mx-auto mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-4">Pro Feature Locked</h3>
          <p className="text-[11px] font-black uppercase tracking-widest text-zinc-500 mb-8 max-w-xs mx-auto leading-relaxed">
            Unlock the ability to manage feedback on your poet updates with WordStack Pro.
          </p>
          <Link href="/upgrade" className="inline-flex items-center space-x-2 bg-white text-black px-8 py-3 rounded-full text-[11px] font-black uppercase tracking-widest hover:scale-105 transition-transform">
            <span>Upgrade Now</span>
            <Lock className="w-4 h-4 ml-1" />
          </Link>
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <ShieldCheck className="w-32 h-32 text-white" />
          </div>
        </div>
      ) : activeTab === "poems" ? (
        /* ── Poem comments: original card style ── */
        <div className="space-y-4">
          {poemComments.map(comment => (
            <div key={comment.id} className="p-6 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-[32px] group hover:border-gray-200 dark:hover:border-zinc-800 transition-all shadow-sm">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-zinc-900 flex items-center justify-center border border-gray-100 dark:border-zinc-800 flex-shrink-0">
                    <span className="text-xs font-black text-black dark:text-white uppercase">{comment.user[0]}</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 flex-wrap">
                      <p className="text-[11px] font-black uppercase tracking-tight text-black dark:text-white">@{comment.user}</p>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest italic">on</span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-[#ff4d4d]">{comment.poemTitle}</span>
                      <span className="text-[9px] text-gray-300 dark:text-zinc-800 font-black uppercase tracking-widest ml-1">{new Date(comment.timestamp).toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-zinc-400 font-medium italic leading-relaxed">"{comment.content}"</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => deletePoemComment(comment.id)}
                    className="flex-1 md:flex-none flex items-center justify-center space-x-2 p-3 bg-red-50/50 dark:bg-red-900/10 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all group/btn"
                  >
                    <Trash2 className="w-4 h-4 text-red-400 group-hover/btn:text-red-600" />
                    <span className="md:hidden text-[10px] font-black uppercase tracking-widest text-red-500">Delete</span>
                  </button>
                  <Link href={`/modern/poem/${comment.poemId}`} className="flex-1 md:flex-none flex items-center justify-center space-x-2 p-3 bg-gray-50 dark:bg-zinc-950 hover:bg-white dark:hover:bg-black border border-transparent hover:border-gray-100 dark:hover:border-zinc-900 rounded-xl transition-all">
                    <ChevronRight className="w-4 h-4 text-gray-300" />
                    <span className="md:hidden text-[10px] font-black uppercase tracking-widest text-gray-500">View</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
          {poemComments.length === 0 && (
            <div className="py-20 text-center bg-gray-50 dark:bg-zinc-950 rounded-[40px] border border-dashed border-gray-200 dark:border-zinc-800">
              <MessageCircle className="w-12 h-12 text-gray-200 dark:text-zinc-800 mx-auto mb-4" />
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">No interactions found in this category.</p>
            </div>
          )}
        </div>
      ) : (
        /* ── Update comments: X-style feed ── */
        <div className="border border-gray-100 dark:border-zinc-900 rounded-3xl overflow-hidden divide-y divide-gray-100 dark:divide-zinc-900">
          {updateComments.length === 0 ? (
            <div className="py-20 text-center bg-gray-50 dark:bg-zinc-950">
              <Zap className="w-12 h-12 text-gray-200 dark:text-zinc-800 mx-auto mb-4" />
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">No update feedback yet.</p>
            </div>
          ) : (
            updateComments.map(comment => (
              <div
                key={comment.id}
                className="flex items-start gap-3 px-5 py-4 bg-white dark:bg-black hover:bg-gray-50/60 dark:hover:bg-zinc-950/80 transition-colors group"
              >
                {/* Avatar */}
                <div className="w-9 h-9 rounded-full bg-gray-100 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-black text-black dark:text-white uppercase">{comment.user[0]}</span>
                </div>

                {/* Body */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-[13px] font-black text-black dark:text-white tracking-tight">@{comment.user}</span>
                    <span className="text-[11px] text-gray-400 dark:text-zinc-600">·</span>
                    <span className="text-[11px] text-gray-400 dark:text-zinc-500">{relativeTime(comment.timestamp)}</span>
                  </div>
                  <p className="text-[14px] text-gray-700 dark:text-zinc-300 leading-snug mt-0.5 break-words">{comment.content}</p>
                </div>

                {/* Delete */}
                <button
                  onClick={() => deleteUpdateComment(comment.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 flex-shrink-0 self-start mt-0.5"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4 text-red-400 hover:text-red-600 transition-colors" />
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
