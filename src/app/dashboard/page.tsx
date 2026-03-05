"use client";

import { useUser } from "@/context/UserContext";
import { 
  Users, 
  UserPlus, 
  FileText, 
  Zap,
  ArrowUpRight,
  TrendingUp,
  MessageCircle
} from "lucide-react";
import Link from "next/link";

export default function DashboardOverview() {
  const { 
    isPro, 
    myPoems, 
    followers, 
    following, 
    poemComments, 
    updateComments
  } = useUser();

  const publishedCount = myPoems.filter(p => p.status === "published").length;
  const draftCount = myPoems.filter(p => p.status === "draft").length;
  const totalComments = poemComments.length + (isPro ? updateComments.length : 0);

  const stats = [
    { label: "Published Poems", value: publishedCount, icon: FileText, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-900/10" },
    { label: "Followers", value: followers.length, icon: Users, color: "text-[#ff4d4d]", bg: "bg-red-50 dark:bg-red-900/10" },
    { label: "Comments", value: totalComments, icon: MessageCircle, color: "text-green-500", bg: "bg-green-50 dark:bg-green-900/10" },
  ];

  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <h2 className="text-4xl font-black text-black dark:text-white uppercase tracking-tighter mb-4">Workspace Overview</h2>
        <p className="text-gray-500 dark:text-zinc-500 text-sm max-w-lg leading-relaxed font-medium italic font-friendly">
          Welcome back. Your audience is growing, and your words are resonating. Check your stats below.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="p-8 bg-white dark:bg-zinc-950 rounded-[40px] border border-gray-100 dark:border-zinc-900 shadow-sm relative group overflow-hidden">
            <div className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">{stat.label}</p>
            <p className="text-4xl font-black text-black dark:text-white tracking-tighter">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Actions */}
        <div className="space-y-6">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-black/30 dark:text-white/30">Quick Actions</h3>
          <div className="grid grid-cols-1 gap-4">
            <Link href="/create" className="flex items-center justify-between p-6 bg-gray-50 dark:bg-zinc-950 rounded-3xl border border-gray-100 dark:border-zinc-900 hover:bg-white dark:hover:bg-black transition-all group">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-white dark:bg-black rounded-xl border border-gray-100 dark:border-zinc-800">
                  <FileText className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-sm font-black uppercase tracking-tight text-black dark:text-white">Draft a New Poem</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Capture the inspiration now.</p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-gray-300 group-hover:text-black dark:group-hover:text-white transition-colors" />
            </Link>

            <Link href="/dashboard/social" className="flex items-center justify-between p-6 bg-gray-50 dark:bg-zinc-950 rounded-3xl border border-gray-100 dark:border-zinc-900 hover:bg-white dark:hover:bg-black transition-all group">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-white dark:bg-black rounded-xl border border-gray-100 dark:border-zinc-800">
                  <UserPlus className="w-5 h-5 text-[#ff4d4d]" />
                </div>
                <div>
                  <p className="text-sm font-black uppercase tracking-tight text-black dark:text-white">Review Followers</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">See who is reading your work.</p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-gray-300 group-hover:text-black dark:group-hover:text-white transition-colors" />
            </Link>
          </div>
        </div>

        {/* Pro Banner */}
        {!isPro && (
          <div className="p-8 bg-zinc-900 dark:bg-zinc-950 rounded-[40px] relative overflow-hidden group">
            <div className="relative z-10">
              <div className="flex items-center space-x-2 mb-4">
                <div className="px-2 py-1 bg-[#ff4d4d] text-white text-[9px] font-black uppercase rounded tracking-widest">WordStack Pro</div>
              </div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-4 font-friendly">Unlock Poet Analytics</h3>
              <p className="text-zinc-400 text-sm mb-8 leading-relaxed font-medium italic font-friendly">
                Get deeper insights into your audience, browse all followers, and manage update comments with Pro.
              </p>
              <Link href="/upgrade" className="inline-flex items-center space-x-2 bg-white text-black px-8 py-3 rounded-full text-[11px] font-black uppercase tracking-widest hover:scale-105 transition-transform">
                <span>Upgrade to Pro</span>
                <TrendingUp className="w-4 h-4" />
              </Link>
            </div>
            <Zap className="absolute -bottom-10 -right-10 w-48 h-48 text-white/5 rotate-12 group-hover:scale-110 transition-transform" />
          </div>
        )}
      </div>

      {/* Recent Activity Mock */}
      <div className="space-y-6">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-black/30 dark:text-white/30">Recent Activity</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-4 p-4 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-3xl">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <p className="text-sm font-bold text-gray-600 dark:text-zinc-400 font-friendly">
              <span className="text-black dark:text-white font-bold">@{followers[0]?.username}</span> liked your poem <span className="text-[#ff4d4d]">Midnight Echoes</span>
            </p>
            <span className="text-[10px] text-gray-300 ml-auto font-black uppercase tracking-widest">2h ago</span>
          </div>
          <div className="flex items-center space-x-4 p-4 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-3xl">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <p className="text-sm font-bold text-gray-600 dark:text-zinc-400 font-friendly">
              <span className="text-black dark:text-white font-bold">@{followers[1]?.username}</span> commented on <span className="text-[#ff4d4d]">Crimson Horizon</span>
            </p>
            <span className="text-[10px] text-gray-300 ml-auto font-black uppercase tracking-widest">5h ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}
