"use client";

import { useState } from "react";
import { Search, Zap } from "lucide-react";
import Link from "next/link";
import { MOCK_POETS } from "@/types";
import { Input } from "@/components/ui/input";

export default function PoetsPage() {
  const [search, setSearch] = useState("");
  
  const poets = Object.values(MOCK_POETS).filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.handle.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-300 pb-32">
      <main className="max-w-xl mx-auto px-4 pt-24">
        <header className="mb-10">
          <h1 className="text-3xl font-black uppercase tracking-tighter mb-6">Poets</h1>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 opacity-20" size={18} />
            <Input 
              placeholder="Search poets..." 
              className="pl-12 h-14 bg-gray-50 dark:bg-zinc-950 border-none rounded-2xl focus-visible:ring-1 focus-visible:ring-[#ff4d4d]"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </header>

        <div className="grid grid-cols-1 gap-4">
          {poets.map((poet) => (
            <Link 
              key={poet.id} 
              href={`/modern/poet/${poet.id}`}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-transparent hover:border-[#ff4d4d]/20 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-100 dark:border-zinc-900 group-hover:scale-105 transition-transform">
                  <img src={poet.avatar} alt={poet.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="font-bold group-hover:text-[#ff4d4d] transition-colors">{poet.name}</p>
                    {poet.isPro && <Zap size={12} className="fill-[#ff4d4d] text-[#ff4d4d]" />}
                  </div>
                  <p className="text-[10px] opacity-40 font-bold uppercase tracking-widest">{poet.handle}</p>
                </div>
              </div>
              <button className="text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full border border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all">
                Profile
              </button>
            </Link>
          ))}
        </div>

        {poets.length === 0 && (
          <div className="py-20 text-center opacity-20">
            <p className="text-sm font-black uppercase tracking-[0.2em]">No poets found</p>
          </div>
        )}
      </main>
    </div>
  );
}
