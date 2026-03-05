"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { ArrowLeft, Eye, Send, Save, Info, Tag as TagIcon, X, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";

const PoemEditor = dynamic(() => import("@/components/PoemEditor"), { ssr: false });

export default function CreatePoemPage() {
  const { myPoems, setMyPoems, isPro, allTags, addTag, addGlobalPoem } = useUser();
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit");

  const [title, setTitle] = useState("");
  const [contentHtml, setContentHtml] = useState("");
  const [contentText, setContentText] = useState("");
  const [alignment, setAlignment] = useState<"left" | "center">("left");
  const [isPreview, setIsPreview] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  // Tag state
  const [isTagDialogOpen, setIsTagDialogOpen] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (editId) {
      const poem = myPoems.find(p => p.id === editId);
      if (poem) {
        setTitle(poem.title);
        setContentHtml((poem as any).content || "");
        setAlignment(poem.alignment || "left");
        setIsEditing(true);
      }
    }
  }, [editId, myPoems]);

  const maxTags = isPro ? 3 : 1;

  const handlePublishClick = () => {
    if (!title.trim() || !contentText.trim()) {
      alert("Please enter a title and some content.");
      return;
    }
    setIsTagDialogOpen(true);
  };

  const handleGoLive = () => {
    const authorId = isPro ? "lee_creator" : "liz_poet";
    
    if (isEditing && editId) {
      // Update existing poem
      setMyPoems(prev => {
        const updated = prev.map(p => {
          if (p.id === editId) {
              return {
                ...p,
                title,
                  preview: contentText.split("\n").slice(0, 3).join("\n").substring(0, 200) + (contentText.length > 200 || contentText.split("\n").length > 3 ? "..." : ""),
                  content: contentHtml,
                alignment,
                status: "published" as const,
                publishedAt: new Date().toISOString(),
              };
          }
          return p;
        });
        localStorage.setItem("wordstack-my-poems", JSON.stringify(updated));
        return updated;
      });
    } else {
      // 1. Add to My Poems (Dashboard)
      const newDashboardPoem = {
        id: Math.random().toString(36).substr(2, 9),
        title,
        preview: contentText.split("\n")[0].substring(0, 100) + "...",
        content: contentHtml,
        alignment,
        status: "published" as const,
        commentsEnabled: true,
        publishedAt: new Date().toISOString(),
      };

      setMyPoems((prev) => {
        const updated = [newDashboardPoem, ...prev];
        localStorage.setItem("wordstack-my-poems", JSON.stringify(updated));
        return updated;
      });

      // 2. Add to Global Poems
      addGlobalPoem({
        title,
        excerpt: contentText.split("\n")[0].substring(0, 100) + "...",
        content: contentHtml,
        authorId,
        tags: selectedTags,
        commentsEnabled: true,
        alignment
      });
    }

    router.push("/dashboard/poems");
  };

  const handleSaveDraft = () => {
    if (!title.trim() || !contentText.trim()) {
      alert("Please enter a title and some content.");
      return;
    }

    if (isEditing && editId) {
      setMyPoems(prev => {
        const updated = prev.map(p => {
          if (p.id === editId) {
              return {
                ...p,
                title,
                  preview: contentText.split("\n").slice(0, 3).join("\n").substring(0, 200) + (contentText.length > 200 || contentText.split("\n").length > 3 ? "..." : ""),
                  content: contentHtml,
                alignment,
                status: "draft" as const,
              };
          }
          return p;
        });
        localStorage.setItem("wordstack-my-poems", JSON.stringify(updated));
        return updated;
      });
    } else {
      const newDashboardPoem = {
        id: Math.random().toString(36).substr(2, 9),
        title,
        preview: contentText.split("\n")[0].substring(0, 100) + "...",
        content: contentHtml,
        alignment,
        status: "draft" as const,
        commentsEnabled: true,
        publishedAt: new Date().toISOString(),
      };

      setMyPoems((prev) => {
        const updated = [newDashboardPoem, ...prev];
        localStorage.setItem("wordstack-my-poems", JSON.stringify(updated));
        return updated;
      });
    }

    router.push("/dashboard/poems");
  };

  const toggleTag = (tagName: string) => {
    if (selectedTags.includes(tagName)) {
      setSelectedTags(prev => prev.filter(t => t !== tagName));
    } else {
      if (selectedTags.length >= maxTags) {
        alert(`As a ${isPro ? "Pro" : "Free"} poet, you can add up to ${maxTags} tag${maxTags > 1 ? "s" : ""}.`);
        return;
      }
      setSelectedTags(prev => [...prev, tagName]);
    }
  };

  const handleAddCustomTag = () => {
    const name = tagInput.trim();
    if (!name) return;
    
    // Normalize
    const normalizedName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
    
    if (selectedTags.includes(normalizedName)) {
      setTagInput("");
      return;
    }

    if (selectedTags.length >= maxTags) {
      alert(`As a ${isPro ? "Pro" : "Free"} poet, you can add up to ${maxTags} tag${maxTags > 1 ? "s" : ""}.`);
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
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-gray-100 dark:border-zinc-900 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="flex items-center space-x-2 p-2 -ml-4 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-2xl transition-all group"
          >
            <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-black dark:group-hover:text-white" />
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-black dark:group-hover:text-white">
              Exit Editor
            </span>
          </button>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsPreview(!isPreview)}
                title={isPreview ? "Edit" : "Preview"}
                className={`flex items-center justify-center w-10 h-10 rounded-xl transition-all ${
                  isPreview
                    ? "bg-black text-white dark:bg-white dark:text-black"
                    : "bg-gray-50 dark:bg-zinc-950 text-gray-400 hover:text-black dark:hover:text-white border border-gray-100 dark:border-zinc-900"
                }`}
              >
                <Eye className="w-4 h-4" />
              </button>
              <div className="h-6 w-[1px] bg-gray-100 dark:bg-zinc-800 mx-1" />
              <Button
                onClick={handleSaveDraft}
                variant="ghost"
                title="Save Draft"
                className="w-10 h-10 p-0 text-gray-400 hover:text-black dark:hover:text-white"
              >
                <Save className="w-4 h-4" />
              </Button>
              <Button
                onClick={handlePublishClick}
                className="bg-[#ff4d4d] hover:bg-[#ff3333] text-white rounded-xl px-8 py-2.5 text-[10px] font-black uppercase tracking-widest shadow-lg shadow-[#ff4d4d]/20 transition-all hover:scale-105"
              >
                <Send className="w-4 h-4 mr-2" />
                {isEditing ? "Update" : "Publish"}
              </Button>
            </div>
          </div>
        </header>

        {/* Tag Selection Dialog */}
        <Dialog open={isTagDialogOpen} onOpenChange={setIsTagDialogOpen}>
          <DialogContent className="max-w-md p-8 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-[32px] shadow-2xl">
            <DialogHeader className="mb-6">
              <DialogTitle className="text-2xl font-black uppercase tracking-tighter">{isEditing ? "Update" : "Add"} Discovery Tags</DialogTitle>
              <DialogDescription className="text-xs font-bold uppercase tracking-widest opacity-40 mt-2 leading-relaxed">
                Help readers discover your work. {isPro ? "As a Pro poet, you can add up to 3 tags." : "Free poets can add 1 tag."}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-8">
              {/* Selected Tags */}
              <div className="flex flex-wrap gap-2">
                {selectedTags.length > 0 ? (
                  selectedTags.map(tag => (
                    <span key={tag} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black dark:bg-white text-white dark:text-black text-[10px] font-black uppercase tracking-widest rounded-full">
                      {tag}
                      <button onClick={() => toggleTag(tag)} className="hover:opacity-60">
                        <X size={10} />
                      </button>
                    </span>
                  ))
                ) : (
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-20 py-2">No tags selected yet</p>
                )}
              </div>

              {/* Tag Input & Suggestions */}
              <div className="space-y-4 relative">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => {
                      setTagInput(e.target.value);
                      setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    placeholder="Search or create a tag..."
                    className="w-full pl-11 pr-4 py-4 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl text-xs font-bold uppercase tracking-widest outline-none focus:ring-1 focus:ring-[#ff4d4d] transition-all"
                  />
                  {tagInput.trim() && !allTags.find(t => t.name.toLowerCase() === tagInput.trim().toLowerCase()) && (
                    <button
                      onClick={handleAddCustomTag}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black dark:bg-white text-white dark:text-black rounded-lg hover:opacity-80 transition-opacity"
                    >
                      <Plus size={14} />
                    </button>
                  )}
                </div>

                {showSuggestions && tagInput.trim() && filteredTags.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 p-2 bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl shadow-xl z-50 max-h-48 overflow-y-auto">
                    {filteredTags.map(tag => (
                      <button
                        key={tag.id}
                        onClick={() => {
                          toggleTag(tag.name);
                          setTagInput("");
                          setShowSuggestions(false);
                        }}
                        className="w-full text-left px-4 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 dark:hover:bg-zinc-900 rounded-xl transition-colors"
                      >
                        {tag.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Popular/Suggested Tags */}
              <div className="space-y-3">
                <label className="text-[9px] font-black uppercase tracking-[0.2em] opacity-30">Popular Topics</label>
                <div className="flex flex-wrap gap-2">
                  {allTags.filter(t => !selectedTags.includes(t.name)).slice(0, 5).map(tag => (
                    <button
                      key={tag.id}
                      onClick={() => toggleTag(tag.name)}
                      className="px-3 py-1.5 border border-gray-100 dark:border-zinc-900 hover:border-black dark:hover:border-white text-[9px] font-black uppercase tracking-widest rounded-full transition-all"
                    >
                      {tag.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <DialogFooter className="mt-10 flex gap-3">
              <button
                onClick={() => setIsTagDialogOpen(false)}
                className="flex-1 px-6 py-4 bg-gray-50 dark:bg-zinc-900 text-xs font-bold uppercase tracking-widest rounded-2xl hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleGoLive}
                className="flex-1 px-6 py-4 bg-[#ff4d4d] text-white text-xs font-bold uppercase tracking-widest rounded-2xl hover:scale-[1.02] transition-all shadow-lg shadow-[#ff4d4d]/20"
              >
                {isEditing ? "Save & Go Live" : "Go Live"}
              </button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <main className="max-w-3xl mx-auto px-6 py-12">
          {isPreview ? (
            /* ── Preview ─────────────────────────────── */
            <div className="space-y-10 animate-in fade-in duration-500">
              <div className="space-y-4">
                <span className="px-3 py-1 bg-[#ff4d4d]/10 text-[#ff4d4d] text-[9px] font-black uppercase tracking-widest rounded-full">
                  Preview Mode
                </span>
                  <h1
                    className={`text-5xl md:text-6xl font-black text-black dark:text-white tracking-tight leading-tight ${alignment === "center" ? "text-center" : "text-left"}`}
                    style={{ fontFamily: "var(--font-source-serif), Charter, 'Bitstream Charter', Cambria, serif" }}
                  >
                    {title || "Untitled Poem"}
                  </h1>
                </div>
                <div
                  className={`text-xl text-gray-800 dark:text-gray-200 leading-[1.9] ${alignment === "center" ? "text-center" : "text-left"}`}
                  style={{ fontFamily: "var(--font-source-serif), Charter, 'Bitstream Charter', Cambria, serif" }}
                  dangerouslySetInnerHTML={{ __html: contentHtml || "<p>Your verse will appear here…</p>" }}
                />
            </div>
          ) : (
            /* ── Editor ──────────────────────────────── */
            <div className="space-y-10">
              {/* Title — free casing, no border */}
              <input
                type="text"
                placeholder="Title…"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={`w-full bg-transparent border-none text-5xl md:text-6xl font-black text-black dark:text-white placeholder:text-gray-200 dark:placeholder:text-zinc-800 focus:outline-none focus:ring-0 tracking-tight leading-tight ${alignment === "center" ? "text-center" : "text-left"}`}
                style={{ fontFamily: "var(--font-source-serif), Charter, 'Bitstream Charter', Cambria, serif" }}
              />

              {/* Rich-text body */}
              <PoemEditor content={contentHtml} onChange={(html, text) => { setContentHtml(html); setContentText(text); }} onAlignmentChange={setAlignment} />

              {/* Info strip */}
              <div className="flex items-center space-x-4 p-6 bg-gray-50 dark:bg-zinc-950 rounded-3xl">
                <Info className="w-5 h-5 text-gray-300 shrink-0" />
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-relaxed">
                  By publishing, your poem will be visible to all WordStack users and accessible via your poet profile.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    );
  }
  