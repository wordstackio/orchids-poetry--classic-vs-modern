"use client";

import { useUser } from "@/context/UserContext";
import { 
  FileText, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff, 
  MessageCircle, 
  MessageCircleOff,
  Search,
  Plus
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function MyPoemsPage() {
  const { 
    myPoems, 
    togglePoemStatus, 
    togglePoemComments, 
    deletePoem 
  } = useUser();
  const [search, setSearch] = useState("");

  const filteredPoems = myPoems.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 font-friendly">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-black dark:text-white uppercase tracking-tighter mb-2">My Poems</h2>
          <p className="text-gray-500 dark:text-zinc-500 text-sm font-medium italic">
            You have {myPoems.length} total verses in your collection.
          </p>
        </div>
        <Link 
          href="/create" 
          className="flex items-center space-x-2 bg-[#ff4d4d] text-white px-6 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:scale-105 transition-transform"
        >
          <Plus className="w-4 h-4" />
          <span>New Poem</span>
        </Link>
      </div>

      {/* Search Bar */}
      <div className="relative group">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-black dark:group-focus-within:text-white transition-colors" />
        <input 
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-6 py-4 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl text-sm focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition-all"
        />
      </div>

      {/* Poems List */}
      <div className="space-y-4">
        {filteredPoems.map(poem => (
          <div key={poem.id} className="p-6 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-[32px] group hover:border-gray-200 dark:hover:border-zinc-800 transition-all shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <h4 className="text-xl font-black text-black dark:text-white tracking-tight">{poem.title}</h4>
                  <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full border ${
                    poem.status === "published" 
                      ? "bg-green-50 dark:bg-green-900/10 border-green-100 dark:border-green-800 text-green-600 dark:text-green-400" 
                      : "bg-gray-50 dark:bg-zinc-900 border-gray-100 dark:border-zinc-800 text-gray-500"
                  }`}>
                    {poem.status}
                  </span>
                </div>
                <p className="text-sm text-gray-500 dark:text-zinc-500 line-clamp-1 italic">"{poem.preview}"</p>
                <div className="flex items-center space-x-4 pt-2">
                   <div className="flex items-center space-x-1.5">
                      <div className={`w-1.5 h-1.5 rounded-full ${poem.commentsEnabled ? 'bg-green-500' : 'bg-red-500'}`} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                        Comments {poem.commentsEnabled ? 'ON' : 'OFF'}
                      </span>
                   </div>
                   <span className="text-[10px] text-gray-300 dark:text-zinc-800">•</span>
                   <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                     Published {new Date(poem.publishedAt).toLocaleDateString()}
                   </span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => togglePoemStatus(poem.id)}
                  className="flex-1 md:flex-none flex items-center justify-center space-x-2 p-3 bg-gray-50 dark:bg-zinc-950 hover:bg-white dark:hover:bg-black border border-transparent hover:border-gray-100 dark:hover:border-zinc-900 rounded-xl transition-all"
                  title={poem.status === "published" ? "Unpublish to Draft" : "Publish Now"}
                >
                  {poem.status === "published" ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-green-500" />}
                  <span className="md:hidden text-[10px] font-black uppercase tracking-widest text-gray-500">
                    {poem.status === "published" ? 'Unpublish' : 'Publish'}
                  </span>
                </button>
                <button 
                  onClick={() => togglePoemComments(poem.id)}
                  className="flex-1 md:flex-none flex items-center justify-center space-x-2 p-3 bg-gray-50 dark:bg-zinc-950 hover:bg-white dark:hover:bg-black border border-transparent hover:border-gray-100 dark:hover:border-zinc-900 rounded-xl transition-all"
                  title={poem.commentsEnabled ? "Disable Comments" : "Enable Comments"}
                >
                  {poem.commentsEnabled ? <MessageCircle className="w-4 h-4 text-blue-500" /> : <MessageCircleOff className="w-4 h-4 text-red-400" />}
                  <span className="md:hidden text-[10px] font-black uppercase tracking-widest text-gray-500">
                    Comments
                  </span>
                </button>
                  <Link 
                    href={`/create?edit=${poem.id}`}
                    className="flex-1 md:flex-none flex items-center justify-center space-x-2 p-3 bg-gray-50 dark:bg-zinc-950 hover:bg-white dark:hover:bg-black border border-transparent hover:border-gray-100 dark:hover:border-zinc-900 rounded-xl transition-all"
                  >
                    <Edit className="w-4 h-4 text-gray-400" />
                    <span className="md:hidden text-[10px] font-black uppercase tracking-widest text-gray-500">
                      Edit
                    </span>
                  </Link>
                <button 
                  onClick={() => deletePoem(poem.id)}
                  className="flex-1 md:flex-none flex items-center justify-center space-x-2 p-3 bg-red-50/50 dark:bg-red-900/10 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all group"
                >
                  <Trash2 className="w-4 h-4 text-red-400 group-hover:text-red-600" />
                  <span className="md:hidden text-[10px] font-black uppercase tracking-widest text-red-500">
                    Delete
                  </span>
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredPoems.length === 0 && (
          <div className="py-20 text-center bg-gray-50 dark:bg-zinc-950 rounded-[40px] border border-dashed border-gray-200 dark:border-zinc-800">
            <FileText className="w-12 h-12 text-gray-200 dark:text-zinc-800 mx-auto mb-4" />
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">No poems found matches your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
