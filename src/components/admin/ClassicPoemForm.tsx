"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { ArrowLeft, Save, Globe, Eye, EyeOff, Info, Search, X, Plus, Layout, Type, Calendar, MapPin, Search as SeoIcon } from "lucide-react";
import dynamic from "next/dynamic";
import { ClassicPoem } from "@/types";

const PoemEditor = dynamic(() => import("@/components/PoemEditor"), { ssr: false });

interface ClassicPoemFormProps {
  initialData?: ClassicPoem;
  isEditing?: boolean;
}

export default function ClassicPoemForm({ initialData, isEditing = false }: ClassicPoemFormProps) {
  const { addClassicPoem, updateClassicPoem, allTags, addTag } = useUser();
  const router = useRouter();

  const [title, setTitle] = useState(initialData?.title || "");
  const [authorName, setAuthorName] = useState(initialData?.authorName || "");
  const [contentHtml, setContentHtml] = useState(initialData?.content || "");
  const [contentText, setContentText] = useState("");
  const [year, setYear] = useState(initialData?.year || "");
  const [location, setLocation] = useState(initialData?.location || "");
  const [alignment, setAlignment] = useState<"left" | "center">(initialData?.alignment || "left");
  const [published, setPublished] = useState(initialData?.published ?? true);
  const [seoTitle, setSeoTitle] = useState(initialData?.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(initialData?.seoDescription || "");
  
  // Tag state
  const [selectedTags, setSelectedTags] = useState<string[]>(initialData?.tags || []);
  const [tagInput, setTagInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !authorName.trim() || !contentHtml.trim()) {
      alert("Title, Author, and Content are required.");
      return;
    }

    const poemData = {
      title,
      authorName,
      content: contentHtml,
      excerpt: contentText.split("\n").slice(0, 3).join("\n").substring(0, 200),
      year: year.trim() || undefined,
      location: location.trim() || undefined,
      tags: selectedTags,
      alignment,
      published,
      seoTitle: seoTitle.trim() || undefined,
      seoDescription: seoDescription.trim() || undefined,
    };

    if (isEditing && initialData) {
      updateClassicPoem(initialData.id, poemData);
    } else {
      addClassicPoem(poemData);
    }

    router.push("/admin/classics");
  };

  const toggleTag = (tagName: string) => {
    if (selectedTags.includes(tagName)) {
      setSelectedTags(prev => prev.filter(t => t !== tagName));
    } else {
      setSelectedTags(prev => [...prev, tagName]);
    }
  };

  const handleAddCustomTag = () => {
    const name = tagInput.trim();
    if (!name) return;
    const normalizedName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
    if (selectedTags.includes(normalizedName)) {
      setTagInput("");
      return;
    }
    addTag(normalizedName);
    setSelectedTags(prev => [...prev, normalizedName]);
    setTagInput("");
    setShowSuggestions(false);
  };

  const filteredTags = allTags.filter(t => 
    t.name.toLowerCase().includes(tagInput.toLowerCase()) && 
    !selectedTags.includes(t.name)
  );

  return (
    <div className="min-h-screen bg-white dark:bg-black font-friendly">
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-gray-100 dark:border-zinc-900 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-xl transition-all"
            >
              <ArrowLeft className="w-5 h-5 text-gray-500" />
            </button>
            <h1 className="text-xl font-black uppercase tracking-tighter">
              {isEditing ? "Edit Classic" : "New Classic Poem"}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setPublished(!published)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all ${
                published 
                  ? "bg-green-50 dark:bg-green-900/10 border-green-100 dark:border-green-900/20 text-green-600" 
                  : "bg-gray-50 dark:bg-zinc-900 border-gray-100 dark:border-zinc-800 text-gray-400"
              }`}
            >
              {published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{published ? "Published" : "Draft"}</span>
            </button>
            <button
              onClick={handleSubmit}
              className="bg-[#ff4d4d] hover:bg-[#ff3333] text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-[#ff4d4d]/20 transition-all flex items-center gap-2"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isEditing ? "Save Changes" : "Create Classic"}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          {/* Main Content */}
          <section className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Poem Title</label>
              <input
                type="text"
                placeholder="Enter title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-transparent border-none text-4xl font-black text-black dark:text-white placeholder:text-gray-100 dark:placeholder:text-zinc-900 focus:ring-0 p-0"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Poem Content</label>
              <div className="min-h-[400px] border border-gray-100 dark:border-zinc-900 rounded-[32px] p-8 focus-within:border-[#ff4d4d]/20 transition-all">
                <PoemEditor 
                  content={contentHtml} 
                  onChange={(html, text) => { setContentHtml(html); setContentText(text); }} 
                  onAlignmentChange={setAlignment} 
                />
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-8">
          {/* Sidebar - Details */}
          <div className="bg-gray-50 dark:bg-zinc-950 rounded-[40px] border border-gray-100 dark:border-zinc-900 p-8 space-y-8">
            <div className="space-y-6">
              <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                <Type className="w-4 h-4 text-[#ff4d4d]" />
                Metadata
              </h3>
              
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 ml-1">Author Name</label>
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="e.g. Emily Dickinson"
                    className="w-full bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-xl px-4 py-3 text-xs font-bold outline-none focus:ring-1 focus:ring-[#ff4d4d] transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 ml-1">Year (Optional)</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-300" />
                    <input
                      type="text"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      placeholder="e.g. 1862"
                      className="w-full bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-xl pl-10 pr-4 py-3 text-xs font-bold outline-none focus:ring-1 focus:ring-[#ff4d4d] transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 ml-1">Location (Optional)</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-300" />
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Amherst, MA"
                      className="w-full bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-xl pl-10 pr-4 py-3 text-xs font-bold outline-none focus:ring-1 focus:ring-[#ff4d4d] transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="h-px bg-gray-100 dark:bg-zinc-900" />

            {/* Tags */}
            <div className="space-y-6">
              <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#ff4d4d]" />
                Discovery
              </h3>
              
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {selectedTags.map(tag => (
                    <span key={tag} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black dark:bg-white text-white dark:text-black text-[9px] font-black uppercase tracking-widest rounded-full">
                      {tag}
                      <button onClick={() => toggleTag(tag)} className="hover:opacity-60">
                        <X size={10} />
                      </button>
                    </span>
                  ))}
                </div>

                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => {
                      setTagInput(e.target.value);
                      setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    placeholder="Add tag..."
                    className="w-full pl-10 pr-4 py-3 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-xl text-xs font-bold outline-none focus:ring-1 focus:ring-[#ff4d4d] transition-all"
                  />
                  {showSuggestions && tagInput.trim() && filteredTags.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-2 p-2 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl shadow-xl z-50 max-h-48 overflow-y-auto">
                      {filteredTags.map(tag => (
                        <button
                          key={tag.id}
                          onClick={() => {
                            toggleTag(tag.name);
                            setTagInput("");
                            setShowSuggestions(false);
                          }}
                          className="w-full text-left px-3 py-2 text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 dark:hover:bg-zinc-800 rounded-lg transition-colors"
                        >
                          {tag.name}
                        </button>
                      ))}
                    </div>
                  )}
                  {tagInput.trim() && !allTags.find(t => t.name.toLowerCase() === tagInput.trim().toLowerCase()) && (
                    <button
                      onClick={handleAddCustomTag}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-black dark:bg-white text-white dark:text-black rounded-lg hover:opacity-80 transition-opacity"
                    >
                      <Plus size={12} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="h-px bg-gray-100 dark:bg-zinc-900" />

            {/* SEO Section */}
            <div className="space-y-6">
              <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                <SeoIcon className="w-4 h-4 text-[#ff4d4d]" />
                SEO Optimization
              </h3>
              
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 ml-1">Custom SEO Title</label>
                  <input
                    type="text"
                    value={seoTitle}
                    onChange={(e) => setSeoTitle(e.target.value)}
                    placeholder={title || "Classic Poem Title"}
                    className="w-full bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-xl px-4 py-3 text-xs font-bold outline-none focus:ring-1 focus:ring-[#ff4d4d] transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 ml-1">Meta Description</label>
                  <textarea
                    value={seoDescription}
                    onChange={(e) => setSeoDescription(e.target.value)}
                    placeholder="Short summary for search engines..."
                    rows={3}
                    className="w-full bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-xl px-4 py-3 text-xs font-bold outline-none focus:ring-1 focus:ring-[#ff4d4d] transition-all resize-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
