"use client";

import { useState, useRef } from "react";
import { ArrowLeft, Lock, Coffee, Globe, Twitter, Instagram, Mail, Link2, Plus, Trash2, CheckCircle2, Zap, ChevronRight, Camera, Image as ImageIcon, Pin, X } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useUser } from "@/context/UserContext";
import { useScrollHeader } from "@/hooks/useScrollHeader";
import { MOCK_POETS, SocialLink, Poem as GlobalPoem } from "@/types";

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  twitter: <Twitter size={14} />,
  instagram: <Instagram size={14} />,
  website: <Globe size={14} />,
  email: <Mail size={14} />,
  other: <Link2 size={14} />,
};

function ProLock({ label }: { label: string }) {
  return (
    <Link
      href="/upgrade"
      className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-zinc-600 hover:text-[#ff4d4d] transition-colors"
    >
      <Lock size={11} />
      {label} — Pro only
    </Link>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-black/40 dark:text-white/40">{title}</h2>
      {subtitle && <p className="text-xs text-black/30 dark:text-white/30 mt-1">{subtitle}</p>}
    </div>
  );
}

export default function ProfileSettings() {
  const router = useRouter();
  const { isPro, updateMyProfile, allPoems } = useUser();

  // Seed from mock poet (in a real app, this comes from auth context)
  const seedPoet = MOCK_POETS[isPro ? "lee_creator" : "liz_poet"];

  const [displayName, setDisplayName] = useState(seedPoet.name);
  const [handle, setHandle] = useState(seedPoet.handle);
  const [avatar, setAvatar] = useState(seedPoet.avatar);
  const [headerImage, setHeaderImage] = useState(seedPoet.headerImage || "");
  const [pinnedPoemId, setPinnedPoemId] = useState(seedPoet.pinnedPoemId || "");
  const [bio, setBio] = useState(seedPoet.bio);
  const [about, setAbout] = useState(seedPoet.about ?? "");
  const [coffeeLink, setCoffeeLink] = useState(seedPoet.coffeeLink ?? "");
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>(seedPoet.socialLinks ?? []);
  const [newLinkLabel, setNewLinkLabel] = useState("");
  const [newLinkUrl, setNewLinkUrl] = useState("");
  const [newLinkType, setNewLinkType] = useState<SocialLink["type"]>("other");
  const [saved, setSaved] = useState(false);
  const [addingLink, setAddingLink] = useState(false);
  const [isPickingPoem, setIsPickingPoem] = useState(false);

  const isVisible = useScrollHeader(isPickingPoem);

  const myPoems = allPoems.filter((p: GlobalPoem) => p.authorId === seedPoet.id);
  const pinnedPoem = myPoems.find((p: GlobalPoem) => p.id === pinnedPoemId);

  function handleSave() {
    updateMyProfile({
      name: displayName,
      handle,
      avatar,
      headerImage,
      pinnedPoemId,
      bio,
      about,
      coffeeLink,
      socialLinks
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  // Image Upload Simulation
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const headerInputRef = useRef<HTMLInputElement>(null);

  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>, type: 'avatar' | 'header') {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          if (type === 'avatar') setAvatar(event.target.result as string);
          else setHeaderImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  }

  function triggerUpload(type: 'avatar' | 'header') {
    if (!isPro && type === 'header') {
      router.push('/upgrade');
      return;
    }
    if (type === 'avatar') avatarInputRef.current?.click();
    else headerInputRef.current?.click();
  }

  function addSocialLink() {
    if (!newLinkLabel.trim() || !newLinkUrl.trim()) return;
    setSocialLinks([...socialLinks, { label: newLinkLabel.trim(), url: newLinkUrl.trim(), type: newLinkType }]);
    setNewLinkLabel("");
    setNewLinkUrl("");
    setNewLinkType("other");
    setAddingLink(false);
  }

  function removeSocialLink(index: number) {
    setSocialLinks(socialLinks.filter((_, i) => i !== index));
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white pb-32">
      {/* Header */}
      <header className={`sticky top-[64px] z-30 bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-gray-100 dark:border-zinc-900 px-4 py-3 transition-all duration-500 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-[calc(100%+64px)]"}`}>
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="p-2 -ml-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
          >
            <ArrowLeft size={22} strokeWidth={1.5} />
          </button>
          <h1 className="text-sm font-black uppercase tracking-widest">Edit Profile</h1>
          <button
            onClick={handleSave}
            className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
              saved
                ? "bg-green-500 text-white"
                : "bg-black dark:bg-white text-white dark:text-black hover:opacity-80"
            }`}
          >
            {saved ? (
              <span className="flex items-center gap-1.5"><CheckCircle2 size={12} /> Saved</span>
            ) : "Publish"}
          </button>
        </div>
      </header>

        <div className="max-w-2xl mx-auto px-4 pt-10 space-y-16">

            {/* ── IMAGES ─────────────────────────────────────────── */}
            <section>
              <div className="relative mb-20">
                <input 
                  type="file" 
                  ref={headerInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={(e) => handleImageUpload(e, 'header')}
                />
                <input 
                  type="file" 
                  ref={avatarInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={(e) => handleImageUpload(e, 'avatar')}
                />

                {/* Header Image */}
                <div className="h-40 w-full bg-gray-100 dark:bg-zinc-900 rounded-3xl overflow-hidden relative group">
                  {headerImage ? (
                    <img src={headerImage} alt="Cover" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-black/10 dark:text-white/10">
                      <ImageIcon size={40} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      onClick={() => triggerUpload('header')}
                      className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white p-3 rounded-full transition-all"
                    >
                      <Camera size={20} />
                    </button>
                  </div>
                  {!isPro && (
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest">
                      <Lock size={10} /> Pro
                    </div>
                  )}
                </div>

                {/* Avatar Image */}
                <div className="absolute -bottom-12 left-8 group">
                  <div className="w-24 h-24 rounded-full border-4 border-white dark:border-black bg-gray-100 dark:bg-zinc-800 overflow-hidden relative">
                    <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button 
                        onClick={() => triggerUpload('avatar')}
                        className="text-white p-2 rounded-full transition-all"
                      >
                        <Camera size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-end pl-36">
                <div className="pb-2">
                  <h3 className="text-sm font-bold">Profile Visuals</h3>
                  <p className="text-[10px] opacity-40">Tap images to change.</p>
                </div>
              </div>
            </section>


          {/* ── BASIC IDENTITY ───────────────────────────────────── */}

        <section>
          <SectionHeader title="Identity" subtitle="Your public name and handle." />
          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest opacity-40 block mb-2">Display Name</label>
              <input
                value={displayName}
                onChange={e => setDisplayName(e.target.value)}
                placeholder="Your name"
                className="w-full bg-transparent border-b border-gray-200 dark:border-zinc-800 pb-2 text-lg font-[family-name:var(--font-medium-serif)] outline-none focus:border-black dark:focus:border-white transition-colors"
              />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest opacity-40 block mb-2">Handle</label>
              <input
                value={handle}
                onChange={e => setHandle(e.target.value)}
                placeholder="@yourhandle"
                className="w-full bg-transparent border-b border-gray-200 dark:border-zinc-800 pb-2 text-sm font-mono outline-none focus:border-black dark:focus:border-white transition-colors opacity-60"
              />
            </div>
          </div>
        </section>

        {/* ── BIO ──────────────────────────────────────────────── */}
        <section>
          <SectionHeader title="Bio" subtitle="A short line. Appears at the top of your profile." />
          <textarea
            value={bio}
            onChange={e => setBio(e.target.value)}
            rows={2}
            maxLength={160}
            placeholder="A short line about you…"
            className="w-full bg-transparent border-b border-gray-200 dark:border-zinc-800 pb-2 text-base font-[family-name:var(--font-medium-serif)] outline-none focus:border-black dark:focus:border-white transition-colors resize-none leading-relaxed"
          />
          <p className="text-[10px] opacity-30 mt-1 text-right">{bio.length}/160</p>
        </section>

        {/* ── ABOUT (PRO) ──────────────────────────────────────── */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <SectionHeader
              title="About"
              subtitle="Longer bio shown in the About tab on your profile."
            />
            {!isPro && (
              <span className="mb-6">
                <ProLock label="Unlock" />
              </span>
            )}
          </div>
          {isPro ? (
            <textarea
              value={about}
              onChange={e => setAbout(e.target.value)}
              rows={5}
              placeholder="Tell readers who you are, what you write about, what drives you…"
              className="w-full bg-transparent border-b border-gray-200 dark:border-zinc-800 pb-2 text-base font-[family-name:var(--font-medium-serif)] outline-none focus:border-black dark:focus:border-white transition-colors resize-none leading-relaxed"
            />
          ) : (
            <div className="p-6 border border-dashed border-gray-200 dark:border-zinc-800 rounded-2xl text-center">
              <p className="text-sm opacity-50 mb-4 font-[family-name:var(--font-medium-serif)]">Share your story in full. Readers who visit your profile will find it in the About tab.</p>
              <Link href="/upgrade" className="inline-flex items-center gap-2 bg-[#ff4d4d] text-white px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-transform">
                <Zap size={12} className="fill-current" /> Upgrade to Pro
              </Link>
            </div>
          )}
        </section>

        {/* ── SUPPORT LINK (PRO) ───────────────────────────────── */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <SectionHeader
              title="Support Link"
              subtitle="Buy Me a Coffee or Ko-fi URL. Shown as a coffee icon on your profile."
            />
            {!isPro && (
              <span className="mb-6">
                <ProLock label="Unlock" />
              </span>
            )}
          </div>
          {isPro ? (
            <div className="flex items-center gap-3">
              <Coffee size={18} className="text-amber-500 shrink-0" />
              <input
                value={coffeeLink}
                onChange={e => setCoffeeLink(e.target.value)}
                placeholder="https://buymeacoffee.com/you  or  https://ko-fi.com/you"
                className="flex-1 bg-transparent border-b border-gray-200 dark:border-zinc-800 pb-2 text-sm outline-none focus:border-black dark:focus:border-white transition-colors"
              />
            </div>
          ) : (
            <div className="p-5 bg-amber-50 dark:bg-amber-900/10 rounded-2xl flex items-center gap-4">
              <Coffee size={20} className="text-amber-400 shrink-0" />
              <p className="text-xs text-amber-700 dark:text-amber-400 font-medium">Let readers support your work directly. Available on Pro.</p>
            </div>
          )}
        </section>

        {/* ── SOCIAL LINKS ─────────────────────────────────────── */}
        <section>
          <SectionHeader title="Links" subtitle="Social handles, website, email. Shown in the Links tab." />

          <div className="space-y-3 mb-4">
            {socialLinks.map((link, i) => (
              <div key={i} className="flex items-center gap-3 group">
                <span className="text-black/30 dark:text-white/30 shrink-0">{SOCIAL_ICONS[link.type]}</span>
                <span className="flex-1 text-sm truncate">{link.label}</span>
                <span className="text-xs opacity-30 truncate max-w-[140px] hidden sm:block">{link.url}</span>
                <button
                  onClick={() => removeSocialLink(i)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:text-[#ff4d4d]"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>

          {addingLink ? (
            <div className="border border-gray-100 dark:border-zinc-900 rounded-2xl p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest opacity-40 block mb-2">Label</label>
                  <input
                    value={newLinkLabel}
                    onChange={e => setNewLinkLabel(e.target.value)}
                    placeholder="e.g. Twitter"
                    className="w-full bg-transparent border-b border-gray-200 dark:border-zinc-800 pb-1.5 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest opacity-40 block mb-2">Type</label>
                  <select
                    value={newLinkType}
                    onChange={e => setNewLinkType(e.target.value as SocialLink["type"])}
                    className="w-full bg-transparent border-b border-gray-200 dark:border-zinc-800 pb-1.5 text-sm outline-none appearance-none"
                  >
                    <option value="twitter">Twitter / X</option>
                    <option value="instagram">Instagram</option>
                    <option value="website">Website</option>
                    <option value="email">Email</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest opacity-40 block mb-2">URL</label>
                <input
                  value={newLinkUrl}
                  onChange={e => setNewLinkUrl(e.target.value)}
                  placeholder="https://… or mailto:…"
                  className="w-full bg-transparent border-b border-gray-200 dark:border-zinc-800 pb-1.5 text-sm outline-none"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={addSocialLink}
                  disabled={!newLinkLabel.trim() || !newLinkUrl.trim()}
                  className="px-5 py-2 bg-black dark:bg-white text-white dark:text-black rounded-full text-[10px] font-black uppercase tracking-widest disabled:opacity-30 hover:opacity-80 transition-opacity"
                >
                  Add
                </button>
                <button
                  onClick={() => setAddingLink(false)}
                  className="px-5 py-2 text-[10px] font-black uppercase tracking-widest opacity-40 hover:opacity-70 transition-opacity"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setAddingLink(true)}
              className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity"
            >
              <Plus size={13} /> Add a link
            </button>
          )}
        </section>

        {/* ── PRO FEATURES BANNER (free users) ─────────────────── */}
        {!isPro && (
          <section className="p-8 border border-dashed border-gray-200 dark:border-zinc-800 rounded-3xl text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#ff4d4d] mb-2">Pro Features</p>
            <p className="text-sm opacity-60 font-[family-name:var(--font-medium-serif)] mb-6">
              Unlock the full About section, Coffee/Ko-fi support link, custom header image, pinned poem, and full analytics.
            </p>
            <Link
              href="/upgrade"
              className="inline-flex items-center gap-2 bg-[#ff4d4d] text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-transform"
            >
              <Zap size={13} className="fill-current" /> Upgrade to Pro — $1.99
            </Link>
          </section>
        )}

        {/* ── PRO: Header Image & Pinned Poem ──────────────────── */}
        {isPro && (
          <section>
            <SectionHeader title="Pro Extras" subtitle="Available exclusively to Pro subscribers." />
            <div className="space-y-4">
              <div className="p-5 bg-gray-50 dark:bg-zinc-950 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors"
                onClick={() => triggerUpload('header')}
              >
                <div>
                  <p className="text-xs font-bold">Header Image</p>
                  <p className="text-[10px] opacity-40 mt-0.5">The banner at the top of your profile.</p>
                </div>
                <button className="text-[10px] font-black uppercase tracking-widest opacity-50 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
                  Change <ChevronRight size={12} />
                </button>
              </div>
              
              <div className="p-5 bg-gray-50 dark:bg-zinc-950 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors"
                onClick={() => setIsPickingPoem(true)}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold">Pinned Poem</p>
                    {pinnedPoem && <CheckCircle2 size={12} className="text-green-500" />}
                  </div>
                  <p className="text-[10px] opacity-40 mt-0.5">
                    {pinnedPoem ? `Currently: ${pinnedPoem.title}` : "Highlight one poem at the top of your profile."}
                  </p>
                </div>
                <button className="text-[10px] font-black uppercase tracking-widest opacity-50 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
                  {pinnedPoem ? "Change" : "Choose"} <ChevronRight size={12} />
                </button>
              </div>

              <div className="p-5 bg-gray-50 dark:bg-zinc-950 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors">
                <div>
                  <p className="text-xs font-bold">Analytics</p>
                  <p className="text-[10px] opacity-40 mt-0.5">Full view, like, and save breakdowns.</p>
                </div>
                <Link
                  href={`/modern/analytics/${isPro ? "lee_creator" : "liz_poet"}`}
                  className="text-[10px] font-black uppercase tracking-widest opacity-50 group-hover:opacity-100 flex items-center gap-1 transition-opacity"
                >
                  View <ChevronRight size={12} />
                </Link>
              </div>
            </div>
          </section>
        )}

      </div>

      {/* ── PINNED POEM PICKER MODAL ──────────────────────────── */}
      {isPickingPoem && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-zinc-900">
            <div className="p-6 border-b border-gray-100 dark:border-zinc-900 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest">Pin a Poem</h3>
                <p className="text-[10px] opacity-40 mt-1 uppercase tracking-widest">Select one to feature on your profile</p>
              </div>
              <button 
                onClick={() => setIsPickingPoem(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-900 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="max-h-[60vh] overflow-y-auto p-2">
              <button
                onClick={() => {
                  setPinnedPoemId("");
                  setIsPickingPoem(false);
                }}
                className={`w-full text-left p-4 rounded-2xl transition-all flex items-center justify-between mb-1 ${
                  !pinnedPoemId 
                    ? "bg-black text-white dark:bg-white dark:text-black" 
                    : "hover:bg-gray-50 dark:hover:bg-zinc-900"
                }`}
              >
                <div>
                  <p className="text-sm font-bold italic">No pinned poem</p>
                  <p className="text-[10px] opacity-40">Don't highlight any specific poem</p>
                </div>
                {!pinnedPoemId && <Pin size={14} className="fill-current" />}
              </button>

              {myPoems.map((poem: GlobalPoem) => (
                <button
                  key={poem.id}
                  onClick={() => {
                    setPinnedPoemId(poem.id);
                    setIsPickingPoem(false);
                  }}
                  className={`w-full text-left p-4 rounded-2xl transition-all flex items-center justify-between mb-1 ${
                    pinnedPoemId === poem.id
                      ? "bg-black text-white dark:bg-white dark:text-black" 
                      : "hover:bg-gray-50 dark:hover:bg-zinc-900"
                  }`}
                >
                  <div className="flex-1 mr-4">
                    <p className="text-sm font-bold truncate">{poem.title}</p>
                    <p className="text-[10px] opacity-40 truncate">{poem.excerpt.substring(0, 60)}...</p>
                  </div>
                  {pinnedPoemId === poem.id && <Pin size={14} className="fill-current" />}
                </button>
              ))}
              
              {myPoems.length === 0 && (
                <div className="p-10 text-center opacity-40">
                  <p className="text-xs">No published poems to pin.</p>
                </div>
              )}
            </div>
            
            <div className="p-4 bg-gray-50 dark:bg-zinc-900/50 flex justify-end">
               <button 
                onClick={() => setIsPickingPoem(false)}
                className="px-6 py-2 bg-black dark:bg-white text-white dark:text-black rounded-full text-[10px] font-black uppercase tracking-widest"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
