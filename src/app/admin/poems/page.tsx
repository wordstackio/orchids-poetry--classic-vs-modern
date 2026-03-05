"use client";

import { useUser } from "@/context/UserContext";
import { 
  FileText, 
  Search, 
  MoreVertical, 
  Trash2, 
  ExternalLink, 
  Heart, 
  MessageSquare,
  ShieldCheck,
  Ban,
  ArrowUpRight
} from "lucide-react";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";

export default function AdminPoemsPage() {
  const { allPoems, deleteGlobalPoem } = useUser();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPoems = allPoems.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string, title: string) => {
    if (confirm(`Are you sure you want to permanently delete "${title}"? This action cannot be undone.`)) {
      deleteGlobalPoem(id);
      alert("Poem deleted from platform.");
    }
  };

  return (
    <div className="space-y-12 font-friendly">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-black dark:bg-white flex items-center justify-center">
              <FileText className="w-5 h-5 text-white dark:text-black" />
            </div>
            <h2 className="text-3xl font-black text-black dark:text-white uppercase tracking-tighter">Manage Poems</h2>
          </div>
          <p className="text-gray-500 dark:text-zinc-500 text-sm font-medium italic leading-relaxed">
            Review, highlight, or moderate poems across the community.
          </p>
        </div>

        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-hover:text-[#ff4d4d] transition-colors" />
          <input 
            type="text" 
            placeholder="Search poems..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-64 pl-12 pr-6 py-4 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-[20px] text-xs font-bold uppercase tracking-widest focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition-all shadow-sm"
          />
        </div>
      </header>

      <div className="space-y-6">
        {filteredPoems.map((poem) => (
          <div key={poem.id} className="group p-8 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-[40px] shadow-sm hover:border-[#ff4d4d]/20 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-3">
                 {poem.isHighlighted && (
                  <span className="px-3 py-1 bg-amber-50 dark:bg-amber-900/10 text-amber-600 text-[9px] font-black uppercase tracking-widest rounded-full border border-amber-100 dark:border-amber-900/20 flex items-center gap-1.5">
                    <ShieldCheck size={10} /> Community Highlight
                  </span>
                )}
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Poem ID: {poem.id}</span>
              </div>
              
              <div>
                <h3 className="text-xl font-black text-black dark:text-white uppercase tracking-tight mb-2 group-hover:text-[#ff4d4d] transition-colors">
                  {poem.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-zinc-500 font-medium italic line-clamp-2 leading-relaxed">
                  "{poem.excerpt}"
                </p>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-1.5 text-gray-400">
                  <Heart size={14} />
                  <span className="text-xs font-bold">{poem.likes}</span>
                </div>
                <div className="flex items-center gap-1.5 text-gray-400">
                  <MessageSquare size={14} />
                  <span className="text-xs font-bold">{poem.comments}</span>
                </div>
                <div className="h-4 w-px bg-gray-100 dark:bg-zinc-900" />
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-300">{poem.time}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link 
                href={`/modern/poem/${poem.id}`}
                target="_blank"
                className="px-6 py-4 bg-gray-50 dark:bg-zinc-950 text-gray-400 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-gray-100 hover:text-black dark:hover:text-white transition-all flex items-center gap-2 border border-transparent hover:border-gray-100 dark:hover:border-zinc-900"
              >
                View Live <ArrowUpRight size={14} />
              </Link>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="p-4 rounded-2xl bg-gray-50 dark:bg-zinc-950 text-gray-400 hover:text-[#ff4d4d] transition-all border border-transparent hover:border-[#ff4d4d]/10">
                    <MoreVertical size={20} />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 p-2 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-[24px] shadow-2xl z-50">
                  <DropdownMenuItem className="flex items-center gap-3 px-4 py-3 text-[11px] font-black uppercase tracking-widest cursor-pointer hover:bg-amber-50 dark:hover:bg-amber-900/10 hover:text-amber-500 rounded-xl transition-colors">
                    <ShieldCheck size={16} />
                    Highlight Poem
                  </DropdownMenuItem>
                  <DropdownMenuItem className="flex items-center gap-3 px-4 py-3 text-[11px] font-black uppercase tracking-widest cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-900 rounded-xl transition-colors">
                    <Ban size={16} />
                    Hide from Feed
                  </DropdownMenuItem>
                  <div className="h-px bg-gray-50 dark:bg-zinc-900 my-1 mx-2" />
                  <DropdownMenuItem 
                    onClick={() => handleDelete(poem.id, poem.title)}
                    className="flex items-center gap-3 px-4 py-3 text-[11px] font-black uppercase tracking-widest cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/10 hover:text-red-500 rounded-xl transition-colors"
                  >
                    <Trash2 size={16} />
                    Delete Permanently
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        ))}

        {filteredPoems.length === 0 && (
          <div className="py-32 text-center bg-gray-50 dark:bg-zinc-950 rounded-[40px] border border-dashed border-gray-200 dark:border-zinc-800">
            <FileText className="w-16 h-16 text-gray-200 dark:text-zinc-800 mx-auto mb-6" />
            <h3 className="text-xl font-black text-gray-300 uppercase tracking-tighter mb-2">No Poems Found</h3>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              Try adjusting your search criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
