"use client";

import { useState } from "react";
import { useUser } from "@/context/UserContext";
import { 
  Search, 
  Edit3, 
  Trash2, 
  Plus, 
  Image as ImageIcon,
  CheckCircle2,
  X,
  Hash,
  ExternalLink
} from "lucide-react";
import Link from "next/link";
import { Tag } from "@/types";

export default function AdminTagsPage() {
  const { allTags, updateTag, deleteTag, addTag } = useUser();
  const [searchQuery, setSearchQuery] = useState("");
  const [editingTag, setEditingTag] = useState<Tag | null>(null);
  const [isAddingTag, setIsAddingTag] = useState(false);
  const [newTagName, setNewTagName] = useState("");

  const filteredTags = allTags.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUpdateTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTag) return;
    updateTag(editingTag.id, editingTag);
    setEditingTag(null);
  };

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTagName.trim()) return;
    addTag(newTagName);
    setNewTagName("");
    setIsAddingTag(false);
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-black dark:text-white uppercase tracking-tighter mb-4">Manage Tags</h2>
          <p className="text-gray-500 dark:text-zinc-500 text-sm max-w-lg leading-relaxed font-medium italic">
            Curate the platform's discovery topics. Edit descriptions and cover images for better exploration.
          </p>
        </div>
        <button 
          onClick={() => setIsAddingTag(true)}
          className="flex items-center space-x-2 bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-full text-[11px] font-black uppercase tracking-widest hover:scale-105 transition-transform"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Tag</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md group">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-black dark:group-focus-within:text-white transition-colors" />
        <input
          type="text"
          placeholder="Search tags by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-full py-4 pl-14 pr-6 text-sm outline-none focus:ring-2 focus:ring-[#ff4d4d]/20 transition-all shadow-sm"
        />
      </div>

      {/* Tags Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredTags.map((tag) => (
          <div key={tag.id} className="group p-8 bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-[40px] shadow-sm relative overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all">
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-6">
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gray-50 dark:bg-black border border-gray-100 dark:border-zinc-800 shrink-0">
                  {tag.coverImage ? (
                    <img src={tag.coverImage} alt={tag.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-200 dark:text-zinc-800">
                      <Hash size={24} />
                    </div>
                  )}
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => setEditingTag(tag)}
                    className="p-2 bg-gray-50 dark:bg-zinc-900 hover:bg-black dark:hover:bg-white text-gray-400 hover:text-white dark:hover:text-black rounded-xl transition-all"
                  >
                    <Edit3 size={14} />
                  </button>
                  <button 
                    onClick={() => deleteTag(tag.id)}
                    className="p-2 bg-red-50 dark:bg-red-900/10 hover:bg-red-500 text-red-400 hover:text-white rounded-xl transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-black uppercase tracking-tighter text-black dark:text-white mb-2 flex items-center gap-2">
                  {tag.name}
                  <Link href={`/tag/${tag.name.toLowerCase()}`} className="opacity-20 hover:opacity-100 transition-opacity">
                    <ExternalLink size={12} />
                  </Link>
                </h3>
                <p className="text-xs text-gray-500 dark:text-zinc-500 line-clamp-2 italic font-medium">
                  {tag.description || "No description set yet."}
                </p>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-gray-50 dark:border-zinc-900">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#ff4d4d]">
                  {tag.poemCount || 0} Poems
                </span>
                <span className="text-[9px] font-bold uppercase tracking-widest opacity-30">Topic Tag</span>
              </div>
            </div>
            <Hash className="absolute -bottom-6 -right-6 w-32 h-32 text-black/5 dark:text-white/5 rotate-12 group-hover:scale-110 transition-transform" />
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {editingTag && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-black w-full max-w-lg rounded-[40px] overflow-hidden shadow-2xl border border-gray-100 dark:border-zinc-900 animate-in zoom-in-95 duration-300">
            <div className="p-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-2xl font-black uppercase tracking-tighter mb-2">Edit Tag Metadata</h3>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#ff4d4d]">Curate Discovery Experience</p>
                </div>
                <button onClick={() => setEditingTag(null)} className="p-2 hover:bg-gray-50 dark:hover:bg-zinc-900 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleUpdateTag} className="space-y-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest opacity-40">Display Name</label>
                  <input
                    type="text"
                    value={editingTag.name}
                    onChange={(e) => setEditingTag({ ...editingTag, name: e.target.value })}
                    className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl p-4 text-sm font-bold uppercase outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest opacity-40">Description</label>
                  <textarea
                    value={editingTag.description}
                    onChange={(e) => setEditingTag({ ...editingTag, description: e.target.value })}
                    rows={3}
                    className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl p-4 text-sm font-medium italic outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition-all resize-none"
                    placeholder="Describe this topic for discovery..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest opacity-40">Cover Image URL</label>
                  <div className="flex gap-4">
                    <div className="w-16 h-16 bg-gray-50 dark:bg-zinc-950 rounded-xl flex items-center justify-center shrink-0 border border-gray-100 dark:border-zinc-900 overflow-hidden">
                      {editingTag.coverImage ? (
                        <img src={editingTag.coverImage} className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon className="text-gray-300" size={20} />
                      )}
                    </div>
                    <input
                      type="text"
                      value={editingTag.coverImage || ""}
                      onChange={(e) => setEditingTag({ ...editingTag, coverImage: e.target.value })}
                      placeholder="https://images.unsplash.com/..."
                      className="flex-1 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl px-4 text-xs outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition-all"
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-black dark:bg-white text-white dark:text-black py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:opacity-80 transition-all shadow-lg"
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingTag(null)}
                    className="px-8 py-4 bg-gray-50 dark:bg-zinc-900 text-black dark:text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Add Modal */}
      {isAddingTag && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-black w-full max-w-md rounded-[40px] overflow-hidden shadow-2xl border border-gray-100 dark:border-zinc-900 animate-in zoom-in-95 duration-300">
            <div className="p-10">
              <h3 className="text-2xl font-black uppercase tracking-tighter mb-8">Create New Tag</h3>
              <form onSubmit={handleAddTag} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest opacity-40">Tag Name</label>
                  <input
                    type="text"
                    value={newTagName}
                    onChange={(e) => setNewTagName(e.target.value)}
                    placeholder="e.g. Melancholy"
                    autoFocus
                    className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl p-4 text-sm font-bold uppercase outline-none focus:ring-1 focus:ring-[#ff4d4d] transition-all"
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    disabled={!newTagName.trim()}
                    className="flex-1 bg-[#ff4d4d] text-white py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:scale-[1.02] disabled:opacity-30 disabled:scale-100 transition-all shadow-lg shadow-[#ff4d4d]/20"
                  >
                    Create Tag
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAddingTag(false)}
                    className="px-8 py-4 bg-gray-50 dark:bg-zinc-900 text-black dark:text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
