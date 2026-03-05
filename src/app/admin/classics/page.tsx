"use client";

import { useUser } from "@/context/UserContext";
import { Plus, Edit2, Trash2, Search, ArrowLeft, Globe, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function AdminClassicsPage() {
  const { allClassics, deleteClassicPoem, updateClassicPoem } = useUser();
  const [search, setSearch] = useState("");

  const filteredClassics = allClassics.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase()) || 
    p.authorName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 font-friendly">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Link href="/admin/hub" className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-900 rounded-xl transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-500" />
            </Link>
            <h2 className="text-3xl font-black text-black dark:text-white uppercase tracking-tighter">Classic Poems</h2>
          </div>
          <p className="text-gray-500 dark:text-zinc-500 text-sm font-medium italic">
            Manage public-domain and historical literary works.
          </p>
        </div>
        <Link 
          href="/admin/classics/new"
          className="bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Plus className="w-4 h-4" />
          <span>Add Classic</span>
        </Link>
      </header>

      {/* Search */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Search classics by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="block w-full pl-14 pr-6 py-4 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-[24px] text-sm focus:ring-2 focus:ring-[#ff4d4d] focus:border-transparent transition-all outline-none shadow-sm"
        />
      </div>

      <div className="bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-[40px] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-50 dark:border-zinc-900">
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Poem & Author</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Details</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Status</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-zinc-900">
              {filteredClassics.map((poem) => (
                <tr key={poem.id} className="group hover:bg-gray-50/50 dark:hover:bg-zinc-950/50 transition-colors">
                  <td className="px-8 py-6">
                    <div>
                      <p className="font-black text-black dark:text-white mb-0.5">{poem.title}</p>
                      <p className="text-[10px] font-medium text-gray-400">{poem.authorName}</p>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="space-y-1">
                      {poem.year && (
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Year: {poem.year}</p>
                      )}
                      {poem.location && (
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Loc: {poem.location}</p>
                      )}
                      {!poem.year && !poem.location && <p className="text-[10px] text-gray-300 italic">No details</p>}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <button 
                      onClick={() => updateClassicPoem(poem.id, { published: !poem.published })}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-[9px] font-black uppercase tracking-widest transition-all ${
                        poem.published 
                          ? "bg-green-50 dark:bg-green-900/10 border-green-100 dark:border-green-900/20 text-green-600" 
                          : "bg-gray-50 dark:bg-zinc-900 border-gray-100 dark:border-zinc-800 text-gray-400"
                      }`}
                    >
                      {poem.published ? (
                        <>
                          <Eye className="w-3 h-3" />
                          <span>Published</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3 h-3" />
                          <span>Draft</span>
                        </>
                      )}
                    </button>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-end gap-2">
                      <Link 
                        href={`/classics/poem/${poem.id}`}
                        target="_blank"
                        className="p-2.5 rounded-xl border border-gray-100 dark:border-zinc-900 text-gray-400 hover:text-blue-500 hover:border-blue-100 transition-all shadow-sm"
                        title="View Publicly"
                      >
                        <Globe className="w-4 h-4" />
                      </Link>
                      <Link 
                        href={`/admin/classics/${poem.id}`}
                        className="p-2.5 rounded-xl border border-gray-100 dark:border-zinc-900 text-gray-400 hover:text-[#ff4d4d] hover:border-[#ff4d4d]/20 transition-all shadow-sm"
                        title="Edit Poem"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Link>
                      <button 
                        onClick={() => {
                          if (confirm("Delete this classic poem forever?")) {
                            deleteClassicPoem(poem.id);
                          }
                        }}
                        className="p-2.5 rounded-xl border border-gray-100 dark:border-zinc-900 text-gray-400 hover:text-red-500 hover:border-red-100 transition-all shadow-sm"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredClassics.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-8 py-24 text-center">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-300">No classic poems found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
