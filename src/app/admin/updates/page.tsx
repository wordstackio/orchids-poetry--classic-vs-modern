"use client";

import { useUser } from "@/context/UserContext";
import { 
  MessageCircle, 
  Search, 
  MoreVertical, 
  Trash2, 
  ExternalLink, 
  Zap,
  Image as ImageIcon,
  Link as LinkIcon,
  ShieldAlert,
  Clock
} from "lucide-react";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";

export default function AdminUpdatesPage() {
  const { allUpdates, deleteGlobalUpdate } = useUser();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredUpdates = allUpdates.filter(u => 
    u.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to remove this update?")) {
      deleteGlobalUpdate(id);
      alert("Update removed.");
    }
  };

  return (
    <div className="space-y-12 font-friendly">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-black dark:bg-white flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white dark:text-black" />
            </div>
            <h2 className="text-3xl font-black text-black dark:text-white uppercase tracking-tighter">Manage Updates</h2>
          </div>
          <p className="text-gray-500 dark:text-zinc-500 text-sm font-medium italic leading-relaxed">
            Manage status updates, announcements, and pro-poet activities.
          </p>
        </div>

        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-hover:text-[#ff4d4d] transition-colors" />
          <input 
            type="text" 
            placeholder="Search updates..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-64 pl-12 pr-6 py-4 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-[20px] text-xs font-bold uppercase tracking-widest focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition-all shadow-sm"
          />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredUpdates.map((update) => (
          <div key={update.id} className="p-8 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-[40px] shadow-sm hover:border-[#ff4d4d]/20 transition-all space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Update ID: {update.id}</span>
                <span className="text-[9px] px-1.5 py-0.5 rounded-sm bg-[#ff4d4d] text-white font-black uppercase tracking-widest">Pro</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-300">
                <Clock className="w-3 h-3" />
                <span>{update.time}</span>
              </div>
            </div>

            <p className="text-sm font-medium text-gray-700 dark:text-zinc-300 leading-relaxed italic">
              "{update.content}"
            </p>

            {update.image && (
              <div className="rounded-2xl overflow-hidden border border-gray-100 dark:border-zinc-900">
                <img src={update.image} className="w-full h-32 object-cover opacity-80" alt="" />
              </div>
            )}

            {update.link && (
               <div className="p-4 bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-gray-100 dark:border-zinc-900 flex items-center gap-3">
                 <LinkIcon size={14} className="text-[#ff4d4d]" />
                 <span className="text-[10px] font-black uppercase tracking-widest truncate">{update.link.label}</span>
               </div>
            )}

            <div className="flex items-center gap-3 pt-4">
              <Link 
                href="/updates"
                className="flex-1 px-4 py-3 bg-gray-50 dark:bg-zinc-950 text-gray-400 text-[10px] font-black uppercase tracking-widest rounded-xl hover:text-black dark:hover:text-white transition-all text-center border border-transparent hover:border-gray-100 dark:hover:border-zinc-900"
              >
                View on Feed
              </Link>
              <button 
                onClick={() => handleDelete(update.id)}
                className="p-3 rounded-xl bg-red-50 dark:bg-red-900/10 text-red-500 hover:bg-red-100 transition-all"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}

        {filteredUpdates.length === 0 && (
          <div className="py-32 text-center bg-gray-50 dark:bg-zinc-950 rounded-[40px] border border-dashed border-gray-200 dark:border-zinc-800 md:col-span-2">
            <MessageCircle className="w-16 h-16 text-gray-200 dark:text-zinc-800 mx-auto mb-6" />
            <h3 className="text-xl font-black text-gray-300 uppercase tracking-tighter mb-2">No Updates Found</h3>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              Try adjusting your search criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
