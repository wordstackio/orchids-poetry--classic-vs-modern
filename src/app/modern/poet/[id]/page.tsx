"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  Settings,
  Share2,
  BarChart3,
  Users,
  Heart,
  MessageSquare,
  Pin,
  Coffee,
  Globe,
  Twitter,
  Instagram,
  Mail,
  Link2,
    ExternalLink,
    MoreHorizontal,
    ShieldAlert,
    Ban
  } from "lucide-react";
  import Link from "next/link";
import { MOCK_POETS, MOCK_POEMS, SocialLink } from "@/types";
import { useUser } from "@/context/UserContext";
import { useScrollHeader } from "@/hooks/useScrollHeader";
import {
  DropdownMenu,

    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu";
  import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogDescription,
  } from "@/components/ui/dialog";
  
  // Simulated current user — in a real app this comes from auth context

type Tab = "Poems" | "About" | "Links";

function socialIcon(type: SocialLink["type"]) {
  const cls = "w-4 h-4";
  switch (type) {
    case "twitter":   return <Twitter className={cls} />;
    case "instagram": return <Instagram className={cls} />;
    case "website":   return <Globe className={cls} />;
    case "email":     return <Mail className={cls} />;
    default:          return <Link2 className={cls} />;
  }
}

    export default function PoetProfile() {
      const params = useParams();
      const router = useRouter();
      const id = params.id as string;
      const { blockPoet, unblockPoet, blockedPoetIds, reportPoet, allPoets, allPoems, isPro } = useUser();
      
      const poet = allPoets.find(p => p.id === id);
      const poetPoems = allPoems.filter(p => p.authorId === id);
      const pinnedPoem = poet?.pinnedPoemId ? allPoems.find(p => p.id === poet.pinnedPoemId) : null;
    
      const [isFollowed, setIsFollowed] = useState(false);
      const [activeTab, setActiveTab] = useState<Tab>("Poems");
      const [isReportModalOpen, setIsReportModalOpen] = useState(false);
      const [reportReason, setReportReason] = useState("");
    
  const currentUserId = isPro ? "lee_creator" : "liz_poet";
  const isOwnProfile = id === currentUserId;
  const isBlocked = blockedPoetIds.includes(id);
  const isVisible = useScrollHeader(isReportModalOpen);



    const handleReport = () => {
      if (reportReason.trim()) {
          reportPoet(id, poet?.name ?? "", reportReason);
        setIsReportModalOpen(false);
        setReportReason("");
        alert("Report submitted successfully.");
      }
    };


  if (!poet) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-serif mb-4">Poet not found.</p>
          <button onClick={() => router.back()} className="text-blue-500 hover:underline">Go back</button>
        </div>
      </div>
    );
  }

  const hasPoems = poetPoems.length > 0;

  // Pro poets get Poems + About + Links tabs; free poets only see Poems
  const tabs: Tab[] = poet.isPro ? ["Poems", "About", "Links"] : ["Poems"];

  // Shared sticky nav (used for all profile states)
  const stickyNav = (
    <header className={`sticky top-0 md:top-[64px] z-30 bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-gray-100 dark:border-zinc-900 px-4 py-3 transition-all duration-500 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-[calc(100%+64px)]"}`}>
      <div className="max-w-2xl mx-auto flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="p-2 -ml-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
        >
          <ArrowLeft size={24} strokeWidth={1.5} />
        </button>
        <div className="text-center">
          <h2 className="text-sm font-bold tracking-widest uppercase leading-tight">{poet.name}</h2>
          {hasPoems && <p className="text-[10px] opacity-40 uppercase tracking-tighter">{poetPoems.length} Poems</p>}
        </div>
        <div className="flex items-center gap-1">
          <button className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
            <Share2 size={24} strokeWidth={1.5} />
          </button>
          {!isOwnProfile && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
                  <MoreHorizontal size={24} strokeWidth={1.5} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 p-1 bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl shadow-xl">
                <DropdownMenuItem
                  onClick={() => isBlocked ? unblockPoet(id) : blockPoet(id, poet.name)}
                  className="flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-900 rounded-xl transition-colors"
                >
                  <Ban size={16} className={isBlocked ? "text-green-500" : "text-red-500"} />
                  {isBlocked ? "Unblock Poet" : "Block Poet"}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setIsReportModalOpen(true)}
                  className="flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-900 rounded-xl transition-colors text-red-500"
                >
                  <ShieldAlert size={16} />
                  Report Poet
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </header>
  );

  // Shared report dialog
  const reportDialog = (
    <Dialog open={isReportModalOpen} onOpenChange={setIsReportModalOpen}>
      <DialogContent className="max-w-md p-8 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-[32px] shadow-2xl">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-2xl font-black uppercase tracking-tighter">Report {poet.name}</DialogTitle>
          <DialogDescription className="text-xs font-bold uppercase tracking-widest opacity-40 mt-2">
            Help us keep WordStack a safe and respectful community.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6">
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Reason for reporting</label>
            <textarea
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              placeholder="Tell us what's wrong..."
              className="w-full h-32 p-4 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl text-sm focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition-all resize-none font-medium"
            />
          </div>
        </div>
        <DialogFooter className="mt-8 flex gap-3">
          <button
            onClick={() => setIsReportModalOpen(false)}
            className="flex-1 px-6 py-4 bg-gray-50 dark:bg-zinc-900 text-xs font-bold uppercase tracking-widest rounded-2xl hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleReport}
            disabled={!reportReason.trim()}
            className="flex-1 px-6 py-4 bg-black dark:bg-white text-white dark:text-black text-xs font-bold uppercase tracking-widest rounded-2xl hover:opacity-80 disabled:opacity-20 transition-all shadow-lg"
          >
            Submit Report
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );

  // ── No poems published yet ─────────────────────────────────────────────────
  if (!hasPoems) {
    return (
      <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-300 pb-20">
        {stickyNav}
        {reportDialog}
        <div className="max-w-2xl mx-auto px-4 pt-16 flex flex-col items-center text-center">
          <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white dark:border-black shadow-lg mb-6">
            <img src={poet.avatar} alt={poet.name} className="w-full h-full object-cover" />
          </div>
          <h1 className="text-2xl font-bold mb-1">{poet.name}</h1>
          <p className="text-sm opacity-40 font-medium mb-6">{poet.handle}</p>
          <p className="font-[family-name:var(--font-medium-serif)] text-lg leading-relaxed opacity-60 max-w-xs">
            Love poetry. Here to discover new voices and the classics.
          </p>
          {isOwnProfile && (
            <Link
              href="/modern/settings/profile"
              className="mt-8 px-6 py-3 border border-gray-200 dark:border-zinc-800 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors"
            >
              Edit Profile
            </Link>
          )}
          {!isOwnProfile && (
            <button
              onClick={() => setIsFollowed(!isFollowed)}
              className={`mt-8 px-8 py-2 rounded-full font-bold text-xs uppercase tracking-widest transition-all ${
                isFollowed
                  ? "bg-gray-100 dark:bg-zinc-800 text-black dark:text-white"
                  : "bg-black dark:bg-white text-white dark:text-black hover:opacity-80"
              }`}
            >
              {isFollowed ? "Following" : "Follow"}
            </button>
          )}
        </div>
      </div>
    );
  }

  // ── Has poems: full profile ────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-300 pb-20">
      {stickyNav}
      {reportDialog}

      {/* Header image (Pro only) */}
      {poet.isPro && poet.headerImage && (
        <div className="h-48 md:h-64 w-full relative overflow-hidden">
          <img src={poet.headerImage} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      )}

      {/* Profile info */}
      <div className="max-w-2xl mx-auto px-4 pt-6">
        <div className={`flex justify-between items-start relative z-10 ${poet.isPro && poet.headerImage ? "-mt-16 md:-mt-20" : "mt-0"}`}>
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white dark:border-black shadow-lg">
            <img src={poet.avatar} alt={poet.name} className="w-full h-full object-cover" />
          </div>
          <div className={`flex gap-2 items-center ${poet.isPro && poet.headerImage ? "pt-16 md:pt-20" : "pt-2"}`}>
            {/* Coffee icon — only if Pro and link is set */}
            {poet.isPro && poet.coffeeLink && (
              <a
                href={poet.coffeeLink}
                target="_blank"
                rel="noopener noreferrer"
                title="Support this poet"
                className="p-2 rounded-full border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors"
              >
                <Coffee size={18} className="text-amber-500" />
              </a>
            )}
            <button
              onClick={() => setIsFollowed(!isFollowed)}
              className={`px-8 py-2 rounded-full font-bold text-xs uppercase tracking-widest transition-all ${
                isFollowed
                  ? "bg-gray-100 dark:bg-zinc-800 text-black dark:text-white"
                  : "bg-black dark:bg-white text-white dark:text-black hover:opacity-80"
              }`}
            >
              {isFollowed ? "Following" : "Follow"}
            </button>
            {/* Settings — only visible to the poet themselves */}
            {isOwnProfile && (
              <Link
                href="/modern/settings/profile"
                className="p-2 rounded-full border border-gray-200 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors"
              >
                <Settings size={20} />
              </Link>
            )}
          </div>
        </div>

        <div className="mt-4">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            {poet.name}
            {poet.isPro && (
              <span className="text-[10px] bg-black dark:bg-white text-white dark:text-black px-2 py-0.5 rounded-full font-black uppercase tracking-tighter">PRO</span>
            )}
          </h1>
          <p className="text-sm opacity-40 font-medium mb-3">{poet.handle}</p>
          <p className="text-lg font-[family-name:var(--font-medium-serif)] leading-relaxed mb-6">{poet.bio}</p>

          <div className="flex gap-6 pb-6">
            <div className="flex flex-col">
              <span className="font-bold text-lg">{poet.followersCount.toLocaleString()}</span>
              <span className="text-[10px] opacity-40 uppercase tracking-widest font-bold">Followers</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg">{poet.followingCount.toLocaleString()}</span>
              <span className="text-[10px] opacity-40 uppercase tracking-widest font-bold">Following</span>
            </div>
          </div>
        </div>

        {/* Pro Analytics — only visible to the account owner */}
        {poet.isPro && isOwnProfile && poet.analytics && (
          <div className="mb-8 p-6 bg-gray-50 dark:bg-zinc-900 rounded-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2">
                <BarChart3 size={16} />
                Monthly Analytics
              </h3>
              <Link href={`/modern/analytics/${id}`} className="text-[10px] font-bold uppercase tracking-widest opacity-40 hover:opacity-100 underline decoration-2 underline-offset-4">
                View All
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-xl font-bold">{poet.analytics.views.toLocaleString()}</p>
                <p className="text-[9px] opacity-40 font-bold uppercase tracking-tighter">Views</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold">{poet.analytics.likes.toLocaleString()}</p>
                <p className="text-[9px] opacity-40 font-bold uppercase tracking-tighter">Likes</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold">{poet.analytics.saves.toLocaleString()}</p>
                <p className="text-[9px] opacity-40 font-bold uppercase tracking-tighter">Saves</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-[10px] font-bold opacity-30 uppercase tracking-widest">
              <Users size={12} />
              Exclusive to WordStack Pro
            </div>
          </div>
        )}

        {/* Pinned Poem (Pro) */}
        {poet.isPro && pinnedPoem && (
          <div className="mb-12">
            <div className="flex items-center gap-2 text-[10px] font-bold opacity-40 uppercase tracking-widest mb-4">
              <Pin size={12} className="rotate-45" />
              Pinned Poem
            </div>
            <Link href={`/modern/poem/${pinnedPoem.id}`} className="block group">
              <div className={`p-8 border-2 border-black dark:border-white rounded-2xl hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all ${pinnedPoem.alignment === "center" ? "text-center" : "text-left"}`}>
                <h2 className="text-3xl font-[family-name:var(--font-medium-serif)] font-bold mb-4">{pinnedPoem.title}</h2>
                <p className="text-lg font-[family-name:var(--font-medium-serif)] opacity-70 line-clamp-2">{pinnedPoem.excerpt}</p>
              </div>
            </Link>
          </div>
        )}

        {/* Tabs — only rendered if more than one tab (i.e. Pro) */}
        {tabs.length > 1 && (
          <div className="border-b border-gray-100 dark:border-zinc-900 mb-10">
            <div className="flex gap-8">
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 text-xs font-black tracking-[0.15em] uppercase relative transition-all ${
                    activeTab === tab ? "opacity-100" : "opacity-30 hover:opacity-60"
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-0.5 bg-black dark:bg-white rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Poems tab */}
        {(activeTab === "Poems" || !poet.isPro) && (
          <div className="space-y-12">
            {poetPoems.filter(p => p.id !== poet.pinnedPoemId).map(poem => (
              <div key={poem.id} className={`pb-8 border-b border-gray-50 dark:border-zinc-900 last:border-0 ${poem.alignment === "center" ? "text-center" : "text-left"}`}>
                <Link href={`/modern/poem/${poem.id}`}>
                  <h2 className="text-2xl font-[family-name:var(--font-medium-serif)] font-bold mb-4 hover:opacity-60 transition-opacity">
                    {poem.title}
                  </h2>
                </Link>
                <Link href={`/modern/poem/${poem.id}`}>
                  <p className="text-lg font-[family-name:var(--font-medium-serif)] text-gray-600 dark:text-gray-400 mb-6 line-clamp-3 whitespace-pre-wrap hover:opacity-80 transition-opacity">
                    {poem.excerpt}
                  </p>
                </Link>
                <div className="mt-4 mb-6 flex items-center justify-between">
                  <Link href={`/modern/poem/${poem.id}`} className="text-[#ff4d4d] font-bold text-sm hover:underline">
                    Read more
                  </Link>
                  {poem.tags && poem.tags.length > 0 && (
                    <div className="flex gap-2">
                      {poem.tags.map(tag => (
                        <Link
                          key={tag}
                          href={`/tag/${tag.toLowerCase()}`}
                          className="px-2 py-0.5 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-md text-[8px] font-black uppercase tracking-widest hover:border-[#ff4d4d] hover:text-[#ff4d4d] transition-all"
                        >
                          {tag}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-6 text-[10px] font-bold opacity-40 uppercase tracking-widest">
                  <span className="flex items-center gap-1.5"><Heart size={14} /> {poem.likes}</span>
                  <span className="flex items-center gap-1.5"><MessageSquare size={14} /> {poem.comments}</span>
                  <span>{poem.time}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* About tab (Pro only) */}
        {poet.isPro && activeTab === "About" && (
          <div className="max-w-prose">
            {poet.about ? (
              <p className="font-[family-name:var(--font-medium-serif)] text-lg leading-[1.9] whitespace-pre-wrap text-gray-800 dark:text-gray-200">
                {poet.about}
              </p>
            ) : (
              <p className="text-center opacity-30 font-[family-name:var(--font-medium-serif)] text-lg py-16">
                {poet.name} hasn't written an About yet.
              </p>
            )}
          </div>
        )}

        {/* Links tab (Pro only) */}
        {poet.isPro && activeTab === "Links" && (
          <div className="space-y-3 max-w-sm">
            {poet.coffeeLink && (
              <a
                href={poet.coffeeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-2xl hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors group"
              >
                <Coffee size={18} className="text-amber-500 shrink-0" />
                <span className="text-sm font-bold flex-1">
                  {poet.coffeeLink.includes("ko-fi") ? "Support on Ko-fi" : "Buy Me a Coffee"}
                </span>
                <ExternalLink size={13} className="opacity-30 group-hover:opacity-70 transition-opacity" />
              </a>
            )}
            {poet.socialLinks && poet.socialLinks.length > 0 ? (
              poet.socialLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  target={link.type === "email" ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-zinc-900 rounded-2xl hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors group"
                >
                  <span className="text-black/40 dark:text-white/40 shrink-0">{socialIcon(link.type)}</span>
                  <span className="text-sm font-bold flex-1">{link.label}</span>
                  <ExternalLink size={13} className="opacity-20 group-hover:opacity-60 transition-opacity" />
                </a>
              ))
            ) : !poet.coffeeLink ? (
              <p className="text-center opacity-30 font-[family-name:var(--font-medium-serif)] text-lg py-16">
                No links added yet.
              </p>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
