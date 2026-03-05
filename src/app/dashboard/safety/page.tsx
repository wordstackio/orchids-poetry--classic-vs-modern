"use client";

import { useUser } from "@/context/UserContext";
import { 
  ShieldAlert, 
  Unlock, 
  Search,
  AlertTriangle
} from "lucide-react";
import { useState } from "react";

  export default function SafetyPage() {
    const { 
      blockedUsers, 
      unblockUser,
      blockedPoetIds,
      unblockPoet
    } = useUser();
    const [search, setSearch] = useState("");
  
    const filteredBlocked = blockedUsers.filter(user => 
      user.name.toLowerCase().includes(search.toLowerCase()) || 
      user.username.toLowerCase().includes(search.toLowerCase())
    );

    const filteredBlockedPoets = blockedPoetIds.filter(id => id.toLowerCase().includes(search.toLowerCase()));


  return (
    <div className="space-y-8 font-friendly">
      <div>
        <h2 className="text-3xl font-black text-black dark:text-white uppercase tracking-tighter mb-2">Safety & Privacy</h2>
        <p className="text-gray-500 dark:text-zinc-500 text-sm font-medium italic leading-relaxed">
          You are in control of your digital space. Manage blocked accounts here.
        </p>
      </div>

      <div className="p-6 bg-red-50/30 dark:bg-red-900/5 rounded-3xl border border-red-100/50 dark:border-red-900/20 flex items-start space-x-4">
        <div className="w-10 h-10 rounded-full bg-red-100/50 dark:bg-red-900/20 flex items-center justify-center shrink-0">
          <AlertTriangle className="w-5 h-5 text-red-400" />
        </div>
        <div className="space-y-1">
           <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-red-600 dark:text-red-400">Blocked User Behavior</h4>
           <p className="text-[10px] text-gray-500 dark:text-zinc-500 font-bold uppercase tracking-widest leading-relaxed">
             Blocked users cannot comment on your poems or view your poet updates. You can unblock them at any time to restore interaction.
           </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative group">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-black dark:group-focus-within:text-white transition-colors" />
        <input 
          type="text"
          placeholder="Search block list..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-6 py-4 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl text-sm focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition-all"
        />
      </div>

      {/* Blocked Users List Content */}
      <div className="space-y-6">
        <div>
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-4">Users blocked from your space</h3>
          <div className="space-y-4">
            {filteredBlocked.map(user => (
              <div key={user.id} className="flex items-center justify-between p-6 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-[32px] group hover:border-gray-200 dark:hover:border-zinc-800 transition-all shadow-sm">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-red-50/50 dark:bg-red-900/10 flex items-center justify-center border border-red-100/50 dark:border-red-900/20">
                    <ShieldAlert className="w-6 h-6 text-red-400" />
                  </div>
                  <div>
                    <p className="text-[13px] font-black uppercase tracking-tight text-black dark:text-white">{user.name}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">@{user.username}</p>
                  </div>
                </div>
                
                <button 
                  onClick={() => unblockUser(user.id)}
                  className="flex items-center space-x-3 px-6 py-3 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-full hover:bg-gray-50 dark:hover:bg-zinc-950 transition-colors group/btn"
                >
                  <Unlock className="w-4 h-4 text-black dark:text-white group-hover/btn:text-green-500 transition-colors" />
                  <span className="text-[11px] font-black uppercase tracking-widest text-black dark:text-white">Unblock</span>
                </button>
              </div>
            ))}
            {filteredBlocked.length === 0 && (
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-300 py-4 text-center border border-dashed border-gray-100 dark:border-zinc-900 rounded-3xl">No blocked users</p>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-4">Poets hidden from your feed</h3>
          <div className="space-y-4">
            {filteredBlockedPoets.map(poetId => (
              <div key={poetId} className="flex items-center justify-between p-6 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-[32px] group hover:border-gray-200 dark:hover:border-zinc-800 transition-all shadow-sm">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-red-50/50 dark:bg-red-900/10 flex items-center justify-center border border-red-100/50 dark:border-red-900/20">
                    <AlertTriangle className="w-6 h-6 text-red-400" />
                  </div>
                  <div>
                    <p className="text-[13px] font-black uppercase tracking-tight text-black dark:text-white">{poetId}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Poet ID: {poetId}</p>
                  </div>
                </div>
                
                <button 
                  onClick={() => unblockPoet(poetId)}
                  className="flex items-center space-x-3 px-6 py-3 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-full hover:bg-gray-50 dark:hover:bg-zinc-950 transition-colors group/btn"
                >
                  <Unlock className="w-4 h-4 text-black dark:text-white group-hover/btn:text-green-500 transition-colors" />
                  <span className="text-[11px] font-black uppercase tracking-widest text-black dark:text-white">Unblock</span>
                </button>
              </div>
            ))}
            {filteredBlockedPoets.length === 0 && (
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-300 py-4 text-center border border-dashed border-gray-100 dark:border-zinc-900 rounded-3xl">No hidden poets</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
