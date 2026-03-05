"use client";

import { useUser } from "@/context/UserContext";
import { 
  Users, 
  UserPlus, 
  UserMinus, 
  ChevronRight,
  Zap,
  Lock,
  Search
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function SocialPage() {
  const { 
    isPro, 
    followers, 
    following, 
    unfollowUser 
  } = useUser();
  const [activeTab, setActiveTab] = useState<"following" | "followers">("following");
  const [search, setSearch] = useState("");

  const displayList = activeTab === "following" ? following : followers;
  const filteredList = displayList.filter(user => 
    user.name.toLowerCase().includes(search.toLowerCase()) || 
    user.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 font-friendly">
      <div>
        <h2 className="text-3xl font-black text-black dark:text-white uppercase tracking-tighter mb-2">Social Hub</h2>
        <p className="text-gray-500 dark:text-zinc-500 text-sm font-medium italic">
          You are following {following.length} poets and have {followers.length} followers.
        </p>
      </div>

      {/* Social Tabs */}
      <div className="flex space-x-2 p-1.5 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl w-full max-w-sm">
        <button
          onClick={() => setActiveTab("following")}
          className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl transition-all ${
            activeTab === "following" 
              ? "bg-white dark:bg-black shadow-sm text-black dark:text-white" 
              : "text-gray-400 hover:text-black dark:hover:text-white"
          }`}
        >
          <UserPlus className="w-4 h-4" />
          <span className="text-[10px] font-black uppercase tracking-widest">Following</span>
        </button>
        <button
          onClick={() => setActiveTab("followers")}
          className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl transition-all ${
            activeTab === "followers" 
              ? "bg-white dark:bg-black shadow-sm text-black dark:text-white" 
              : "text-gray-400 hover:text-black dark:hover:text-white"
          }`}
        >
          <Users className="w-4 h-4" />
          <span className="text-[10px] font-black uppercase tracking-widest">Followers</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative group">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-black dark:group-focus-within:text-white transition-colors" />
        <input 
          type="text"
          placeholder={`Search ${activeTab}...`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-6 py-4 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl text-sm focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition-all"
        />
      </div>

      {/* List Content */}
      <div className="space-y-3">
        {activeTab === "followers" && !isPro ? (
          <div className="p-12 text-center bg-zinc-900 dark:bg-zinc-950 rounded-[40px] border border-gray-100 dark:border-zinc-900 relative overflow-hidden group">
            <Zap className="w-12 h-12 text-[#ff4d4d] mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-4">Pro Feature Locked</h3>
            <p className="text-[11px] font-black uppercase tracking-widest text-zinc-500 mb-8 max-w-xs mx-auto leading-relaxed">
              Unlock the complete list of your audience and discover who is reading your work with WordStack Pro.
            </p>
            <Link href="/upgrade" className="inline-flex items-center space-x-2 bg-white text-black px-8 py-3 rounded-full text-[11px] font-black uppercase tracking-widest hover:scale-105 transition-transform">
              <span>Upgrade Now</span>
              <Lock className="w-4 h-4 ml-1" />
            </Link>
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Users className="w-32 h-32 text-white" />
            </div>
          </div>
        ) : (
          <>
            {filteredList.map(user => (
              <div key={user.id} className="flex items-center justify-between p-5 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-[32px] group hover:border-gray-200 dark:hover:border-zinc-800 transition-all shadow-sm">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full border-2 border-white dark:border-zinc-900 bg-gray-100 dark:bg-zinc-800" />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white dark:border-black rounded-full" />
                  </div>
                  <div>
                    <p className="text-[13px] font-black uppercase tracking-tight text-black dark:text-white">{user.name}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">@{user.username}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Link href={`/modern/poet/${user.username}`} className="p-3 hover:bg-gray-50 dark:hover:bg-zinc-950 rounded-2xl transition-all">
                    <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-black dark:group-hover:text-white transition-colors" />
                  </Link>
                  {activeTab === "following" && (
                    <button 
                      onClick={() => unfollowUser(user.id)}
                      className="p-3 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-2xl transition-all group/btn"
                      title="Unfollow"
                    >
                      <UserMinus className="w-5 h-5 text-gray-200 group-hover/btn:text-red-500 transition-colors" />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {filteredList.length === 0 && (
              <div className="py-20 text-center bg-gray-50 dark:bg-zinc-950 rounded-[40px] border border-dashed border-gray-200 dark:border-zinc-800">
                <Users className="w-12 h-12 text-gray-200 dark:text-zinc-800 mx-auto mb-4" />
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                  {search ? `No results for "${search}"` : `You don't have any ${activeTab} yet.`}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
