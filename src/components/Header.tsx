"use client";

import { useState, useEffect } from "react";
import { X, Settings, Moon, Sun, Zap, Download, Trash2, Lock, Bookmark, Heart, ChevronRight, Bell, ShieldCheck, MessageSquare, Info, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { useScrollHeader } from "@/hooks/useScrollHeader";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { isPro, theme, toggleTheme, savedPoems, removePoem, notifications, notificationSettings, updateNotificationSettings } = useUser();
  const pathname = usePathname();
  const isVisible = useScrollHeader(isMenuOpen || isSettingsOpen);

  const unreadNotifications = notifications.filter(n => !n.read).length;

  const isClassics = pathname?.startsWith("/classics");
  const isPoetProfile = pathname?.startsWith("/modern/poet/");

  return (
    <>
      <header className={`sticky top-0 z-50 w-full bg-white dark:bg-black border-b border-gray-100 dark:border-zinc-900 px-4 transition-all duration-500 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-full"}${isPoetProfile ? " hidden md:block" : ""}`}>
        <div className="max-w-7xl mx-auto flex flex-col pt-4 pb-4">
          {/* Top Bar */}
          <div className="flex items-center justify-between relative">
            {/* Profile Pic - Far Left */}
            <div className="flex-1">
                <button
                  onClick={() => setIsMenuOpen(true)}
                  className="w-10 h-10 rounded-full overflow-hidden border border-gray-100 dark:border-zinc-800 hover:opacity-80 transition-opacity"
                >
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${isPro ? "Lee-The-Creator" : "User"}`}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </button>
            </div>

            {/* Platform Name - Centered */}
            <div className={`absolute left-1/2 -translate-x-1/2 ${pathname === "/" ? "hidden" : ""}`}>
              <Link href="/">
                <h1 className="text-xl font-black tracking-tight text-black dark:text-white uppercase">
                  WordStack
                </h1>
              </Link>
            </div>

            {/* Right Icons (Upgrade Link) */}
            <div className="flex-1 flex justify-end">
                <Link 
                  href="/upgrade"
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 border ${
                    isPro 
                    ? "bg-green-50 dark:bg-green-900/20 border-green-100 dark:border-green-800 text-green-600 dark:text-green-400" 
                    : "bg-[#ff4d4d]/10 border-[#ff4d4d]/20 text-[#ff4d4d] hover:bg-[#ff4d4d] hover:text-white"
                  }`}
                >
                  <Zap className={`w-4 h-4 ${isPro ? "fill-current" : "animate-zap"}`} strokeWidth={2.5} />
                  <span className="text-[10px] font-black uppercase tracking-widest hidden sm:inline">
                    {isPro ? "Pro Active" : "Upgrade"}
                  </span>
                </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-out Menu Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm transition-opacity"
          onClick={() => setIsMenuOpen(false)}
        >
          {/* Menu Panel */}
          <div 
            className="fixed inset-y-0 left-0 w-80 bg-white dark:bg-black shadow-2xl p-6 animate-in slide-in-from-left duration-300 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-2xl font-black text-black dark:text-white uppercase tracking-tighter">Menu</h2>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-900 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-black dark:text-white" />
              </button>
            </div>

                <nav className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                  {/* Dashboard Link */}
                  <Link
                    href="/dashboard"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full flex items-center justify-between p-5 bg-gray-50 dark:bg-zinc-950 rounded-2xl hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors group"
                  >
                    <div className="flex items-center space-x-4">
                      <LayoutDashboard className="w-5 h-5 text-black dark:text-white group-hover:scale-110 transition-transform" />
                      <span className="font-bold text-black dark:text-white uppercase text-xs tracking-widest">Dashboard</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-black/20 dark:text-white/20" />
                  </Link>

                  <button
                    onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                  className="w-full flex items-center justify-between p-5 bg-gray-50 dark:bg-zinc-950 rounded-2xl hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors group"
                >
                  <div className="flex items-center space-x-4">
                    <Settings className="w-5 h-5 text-black dark:text-white group-hover:rotate-45 transition-transform" />
                    <span className="font-bold text-black dark:text-white uppercase text-xs tracking-widest">Settings</span>
                  </div>
                  <div className={`w-2 h-2 rounded-full bg-[#ff4d4d] transition-transform ${isSettingsOpen ? 'scale-150' : 'scale-0'}`}></div>
                </button>

                  {isSettingsOpen && (
                      <div className="pl-4 mt-2 space-y-2 animate-in slide-in-from-top-4 duration-200 pb-4">

                        {/* Edit Profile */}
                        <Link
                          href="/modern/settings/profile"
                          onClick={() => setIsMenuOpen(false)}
                          className="flex items-center justify-between p-5 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-2xl hover:bg-gray-50 dark:hover:bg-zinc-950 transition-colors group"
                        >
                          <span className="text-xs font-bold text-black/40 dark:text-white/40 uppercase tracking-widest text-[9px]">Edit Profile</span>
                          <ChevronRight className="w-3 h-3 text-black/20 dark:text-white/20 group-hover:text-black dark:group-hover:text-white transition-colors" />
                        </Link>

                        <div className="p-5 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-2xl">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-black/40 dark:text-white/40 uppercase tracking-widest text-[9px]">Theme Mode</span>
                          <button
                            onClick={toggleTheme}
                            className="flex items-center space-x-2 bg-gray-100 dark:bg-zinc-900 px-4 py-2 rounded-full hover:bg-gray-200 dark:hover:bg-zinc-800 transition-colors"
                          >
                            {theme === "light" ? (
                              <>
                                <Sun className="w-4 h-4 text-orange-500" />
                                <span className="text-[10px] font-black uppercase tracking-wider">Light</span>
                              </>
                            ) : (
                              <>
                                <Moon className="w-4 h-4 text-blue-400" />
                                <span className="text-[10px] font-black uppercase tracking-wider">Dark</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="p-5 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-2xl">
                        <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-50 dark:border-zinc-900/50">
                          <div className="flex items-center space-x-2">
                            <Bell className="w-3 h-3 text-[#ff4d4d]" />
                            <span className="text-xs font-bold text-black/40 dark:text-white/40 uppercase tracking-widest text-[9px]">Notification Toggles</span>
                          </div>
                        </div>
                        
                        <div className="space-y-4 text-[11px] font-bold uppercase tracking-wider">
                          <button 
                            onClick={() => updateNotificationSettings({ system: !notificationSettings.system })}
                            className="flex items-center justify-between w-full group"
                          >
                            <div className="flex items-center space-x-3">
                              <ShieldCheck className={`w-4 h-4 transition-colors ${notificationSettings.system ? 'text-blue-500' : 'text-gray-300 dark:text-zinc-800'}`} />
                              <span className={notificationSettings.system ? 'text-black dark:text-white' : 'text-gray-400'}>System</span>
                            </div>
                            <div className={`w-8 h-4 rounded-full relative transition-colors ${notificationSettings.system ? 'bg-blue-500' : 'bg-gray-200 dark:bg-zinc-800'}`}>
                              <div className={`absolute top-1 w-2 h-2 rounded-full bg-white transition-all ${notificationSettings.system ? 'left-5' : 'left-1'}`}></div>
                            </div>
                          </button>

                          <button 
                            onClick={() => updateNotificationSettings({ activity: !notificationSettings.activity })}
                            className="flex items-center justify-between w-full group"
                          >
                            <div className="flex items-center space-x-3">
                              <MessageSquare className={`w-4 h-4 transition-colors ${notificationSettings.activity ? 'text-[#ff4d4d]' : 'text-gray-300 dark:text-zinc-800'}`} />
                              <span className={notificationSettings.activity ? 'text-black dark:text-white' : 'text-gray-400'}>Activity</span>
                            </div>
                            <div className={`w-8 h-4 rounded-full relative transition-colors ${notificationSettings.activity ? 'bg-[#ff4d4d]' : 'bg-gray-200 dark:bg-zinc-800'}`}>
                              <div className={`absolute top-1 w-2 h-2 rounded-full bg-white transition-all ${notificationSettings.activity ? 'left-5' : 'left-1'}`}></div>
                            </div>
                          </button>

                          <button 
                            onClick={() => updateNotificationSettings({ announcement: !notificationSettings.announcement })}
                            className="flex items-center justify-between w-full group"
                          >
                            <div className="flex items-center space-x-3">
                              <Info className={`w-4 h-4 transition-colors ${notificationSettings.announcement ? 'text-amber-500' : 'text-gray-300 dark:text-zinc-800'}`} />
                              <span className={notificationSettings.announcement ? 'text-black dark:text-white' : 'text-gray-400'}>Announcements</span>
                            </div>
                            <div className={`w-8 h-4 rounded-full relative transition-colors ${notificationSettings.announcement ? 'bg-amber-500' : 'bg-gray-200 dark:bg-zinc-800'}`}>
                              <div className={`absolute top-1 w-2 h-2 rounded-full bg-white transition-all ${notificationSettings.announcement ? 'left-5' : 'left-1'}`}></div>
                            </div>
                          </button>
                        </div>
                      </div>

                      <div className="p-5 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-2xl group transition-all">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-black/40 dark:text-white/40 uppercase tracking-widest text-[9px]">Export Poems</span>
                          {isPro ? (
                            <button 
                              className="flex items-center space-x-2 bg-gray-100 dark:bg-zinc-900 px-4 py-2 rounded-full hover:bg-gray-200 dark:hover:bg-zinc-800 transition-colors"
                              onClick={() => alert("Poems exported as JSON/PDF!")}
                            >
                              <Download className="w-4 h-4 text-[#ff4d4d]" />
                              <span className="text-[10px] font-black uppercase tracking-wider">Export</span>
                            </button>
                          ) : (
                            <Link 
                              href="/upgrade"
                              onClick={() => setIsMenuOpen(false)}
                              className="flex items-center space-x-2 bg-gray-50 dark:bg-zinc-950 px-4 py-2 rounded-full hover:bg-[#ff4d4d]/10 transition-colors group/lock"
                            >
                              <Lock className="w-3 h-3 text-gray-300 dark:text-zinc-700 group-hover/lock:text-[#ff4d4d]" />
                              <span className="text-[10px] font-black uppercase tracking-wider text-gray-300 dark:text-zinc-700 group-hover/lock:text-[#ff4d4d]">Pro Only</span>
                            </Link>
                          )}
                        </div>
                      </div>

                      <div className="p-5 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-2xl">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-black/40 dark:text-white/40 uppercase tracking-widest text-[9px]">Danger Zone</span>
                          <button 
                            className="flex items-center space-x-2 bg-red-50 dark:bg-red-900/10 px-4 py-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors group/del"
                            onClick={() => confirm("Are you sure? This will delete all your WordStacks forever.")}
                          >
                            <Trash2 className="w-4 h-4 text-red-500 group-hover/del:animate-bounce" />
                            <span className="text-[10px] font-black uppercase tracking-wider text-red-500">Delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                )}

                {/* Notifications Link */}
                <Link
                  href="/notifications"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full flex items-center justify-between p-5 bg-gray-50 dark:bg-zinc-950 rounded-2xl hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors group"
                >
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Bell className="w-5 h-5 text-black dark:text-white group-hover:rotate-12 transition-transform" />
                      {unreadNotifications > 0 && (
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#ff4d4d] rounded-full ring-2 ring-white dark:ring-zinc-950"></span>
                      )}
                    </div>
                    <span className="font-bold text-black dark:text-white uppercase text-xs tracking-widest">Notifications</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {unreadNotifications > 0 && (
                      <span className="text-[10px] font-black bg-[#ff4d4d] text-white px-2 py-0.5 rounded-full">
                        {unreadNotifications}
                      </span>
                    )}
                    <ChevronRight className="w-4 h-4 text-black/20 dark:text-white/20" />
                  </div>
                </Link>

                {/* Saved Poems Link */}
                <Link
                  href="/saved"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full flex items-center justify-between p-5 bg-gray-50 dark:bg-zinc-950 rounded-2xl hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors group"
                >
                  <div className="flex items-center space-x-4">
                    <Bookmark className="w-5 h-5 text-black dark:text-white group-hover:scale-110 transition-transform" />
                    <span className="font-bold text-black dark:text-white uppercase text-xs tracking-widest">Saved Poems</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-black bg-[#ff4d4d] text-white px-2 py-0.5 rounded-full">
                      {savedPoems.length}
                    </span>
                    <ChevronRight className="w-4 h-4 text-black/20 dark:text-white/20" />
                  </div>
                </Link>

                {/* Secondary Links Section */}
                <div className="pt-4 mt-4 border-t border-gray-100 dark:border-zinc-900 space-y-2">
                  <p className="text-[10px] font-black text-black/20 dark:text-white/20 uppercase tracking-[0.2em] px-5 mb-2">WordStack Information</p>
                  
                  <div className="grid grid-cols-2 gap-2 px-2">
                    <Link
                      href="/about"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-950 transition-colors group"
                    >
                      <Info className="w-4 h-4 text-black/40 dark:text-white/40 group-hover:text-[#ff4d4d]" />
                      <span className="text-[10px] font-bold text-black dark:text-white uppercase tracking-wider">About</span>
                    </Link>
                    
                    <Link
                      href="/contact"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-950 transition-colors group"
                    >
                      <MessageSquare className="w-4 h-4 text-black/40 dark:text-white/40 group-hover:text-[#ff4d4d]" />
                      <span className="text-[10px] font-bold text-black dark:text-white uppercase tracking-wider">Contact</span>
                    </Link>

                    <Link
                      href="/terms"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-950 transition-colors group"
                    >
                      <ShieldCheck className="w-4 h-4 text-black/40 dark:text-white/40 group-hover:text-[#ff4d4d]" />
                      <span className="text-[10px] font-bold text-black dark:text-white uppercase tracking-wider">Terms</span>
                    </Link>

                    <Link
                      href="/privacy"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-950 transition-colors group"
                    >
                      <Lock className="w-4 h-4 text-black/40 dark:text-white/40 group-hover:text-[#ff4d4d]" />
                      <span className="text-[10px] font-bold text-black dark:text-white uppercase tracking-wider">Privacy</span>
                    </Link>

                    <Link
                      href="/refund-policy"
                      onClick={() => setIsMenuOpen(false)}
                      className="col-span-2 flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-950 transition-colors group"
                    >
                      <Zap className="w-4 h-4 text-black/40 dark:text-white/40 group-hover:text-[#ff4d4d]" />
                      <span className="text-[10px] font-bold text-black dark:text-white uppercase tracking-wider">Refund Policy</span>
                    </Link>
                  </div>
                </div>

              </nav>

            
            <div className="mt-auto">
              <Link 
                href="/modern/poet/lee_creator"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-4 p-5 bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-gray-100 dark:border-zinc-900 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors"
              >
                <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-200 dark:border-zinc-800">
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${isPro ? "Lee-The-Creator" : "User"}`}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <p className="font-bold text-black dark:text-white uppercase text-xs tracking-widest">User Profile</p>
                    {isPro && <Zap className="w-3 h-3 text-[#ff4d4d] fill-current" />}
                  </div>
                  <p className="text-[10px] text-black/40 dark:text-white/40 tracking-wider">poet@wordstack.com</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
