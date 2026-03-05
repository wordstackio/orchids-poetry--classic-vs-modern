"use client";

import { useUser } from "@/context/UserContext";
import { 
  Users, 
  Search, 
  MoreVertical, 
  Trash2, 
  ShieldAlert, 
  Zap, 
  Ban,
  UserCheck,
  AlertCircle
} from "lucide-react";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function AdminPoetsPage() {
  const { allPoets, updateGlobalPoet, terminateAccount, sendWarning } = useUser();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPoets = allPoets.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.handle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const togglePro = (id: string, currentPro: boolean) => {
    updateGlobalPoet(id, { isPro: !currentPro });
    alert(`Pro status ${!currentPro ? 'granted' : 'revoked'} for poet.`);
  };

  const handleWarn = (id: string, name: string) => {
    const message = prompt(`Enter warning for ${name}:`, "Please adhere to community guidelines.");
    if (message) {
      sendWarning(id, message);
      alert("Warning sent.");
    }
  };

  return (
    <div className="space-y-12 font-friendly">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-black dark:bg-white flex items-center justify-center">
              <Users className="w-5 h-5 text-white dark:text-black" />
            </div>
            <h2 className="text-3xl font-black text-black dark:text-white uppercase tracking-tighter">Manage Poets</h2>
          </div>
          <p className="text-gray-500 dark:text-zinc-500 text-sm font-medium italic leading-relaxed">
            Browse and manage all registered poets on the platform.
          </p>
        </div>

        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-hover:text-[#ff4d4d] transition-colors" />
          <input 
            type="text" 
            placeholder="Search poets..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-64 pl-12 pr-6 py-4 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-[20px] text-xs font-bold uppercase tracking-widest focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition-all shadow-sm"
          />
        </div>
      </header>

      <div className="overflow-x-auto -mx-6 md:mx-0">
        <div className="min-w-[800px] px-6 md:px-0">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 dark:border-zinc-900 pb-4">
                <th className="text-left py-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Poet</th>
                <th className="text-left py-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Status</th>
                <th className="text-left py-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Reach</th>
                <th className="text-left py-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Activity</th>
                <th className="text-right py-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 pr-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-zinc-950">
              {filteredPoets.map((poet) => (
                <tr key={poet.id} className="group hover:bg-gray-50/50 dark:hover:bg-zinc-900/50 transition-colors">
                  <td className="py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full border border-gray-100 dark:border-zinc-900 overflow-hidden shadow-sm">
                        <img src={poet.avatar} alt={poet.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-black text-black dark:text-white uppercase tracking-tight">{poet.name}</p>
                        <p className="text-[10px] text-gray-400 font-bold tracking-widest">{poet.handle}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-6">
                    <div className="flex items-center gap-2">
                      {poet.isPro ? (
                        <span className="flex items-center gap-1.5 px-3 py-1.5 bg-[#ff4d4d]/10 text-[#ff4d4d] text-[10px] font-black uppercase tracking-widest rounded-full">
                          <Zap size={10} fill="currentColor" /> Pro
                        </span>
                      ) : (
                        <span className="px-3 py-1.5 bg-gray-100 dark:bg-zinc-800 text-gray-500 text-[10px] font-black uppercase tracking-widest rounded-full">
                          Standard
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-6">
                    <div className="space-y-1">
                      <p className="text-xs font-black text-black dark:text-white">{poet.followersCount}</p>
                      <p className="text-[9px] font-black uppercase tracking-[0.1em] text-gray-400">Followers</p>
                    </div>
                  </td>
                  <td className="py-6">
                     <div className="space-y-1">
                      <p className="text-xs font-black text-black dark:text-white">{poet.analytics?.views || 0}</p>
                      <p className="text-[9px] font-black uppercase tracking-[0.1em] text-gray-400">Views</p>
                    </div>
                  </td>
                  <td className="py-6 text-right pr-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="p-2 rounded-xl hover:bg-white dark:hover:bg-zinc-900 transition-all">
                          <MoreVertical className="w-5 h-5 text-gray-400" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-56 p-2 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-[20px] shadow-2xl z-50">
                        <DropdownMenuItem 
                          onClick={() => togglePro(poet.id, poet.isPro)}
                          className="flex items-center gap-3 px-4 py-3 text-[11px] font-black uppercase tracking-widest cursor-pointer hover:bg-[#ff4d4d]/10 hover:text-[#ff4d4d] rounded-xl transition-colors"
                        >
                          <Zap size={16} />
                          {poet.isPro ? "Revoke Pro" : "Grant Pro"}
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleWarn(poet.id, poet.name)}
                          className="flex items-center gap-3 px-4 py-3 text-[11px] font-black uppercase tracking-widest cursor-pointer hover:bg-amber-50 dark:hover:bg-amber-900/10 hover:text-amber-500 rounded-xl transition-colors"
                        >
                          <AlertCircle size={16} />
                          Send Warning
                        </DropdownMenuItem>
                        <div className="h-px bg-gray-50 dark:bg-zinc-900 my-1 mx-2" />
                        <DropdownMenuItem 
                          onClick={() => terminateAccount(poet.id)}
                          className="flex items-center gap-3 px-4 py-3 text-[11px] font-black uppercase tracking-widest cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/10 hover:text-red-500 rounded-xl transition-colors"
                        >
                          <Ban size={16} />
                          Terminate
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
