"use client";

import React, { useState } from "react";
import { useUser, AppNotification } from "@/context/UserContext";
import Header from "@/components/Header";
import MobileNav from "@/components/MobileNav";
import { Bell, CheckCircle2, Info, MessageSquare, ShieldCheck, Trash2, ArrowLeft, Filter } from "lucide-react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";

export default function NotificationsPage() {
  const { notifications, markAsRead, markAllAsRead } = useUser();
  const [filter, setFilter] = useState<AppNotification["category"] | "all">("all");

  const filteredNotifications = filter === "all" 
    ? notifications 
    : notifications.filter(n => n.category === filter);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getCategoryIcon = (category: AppNotification["category"]) => {
    switch (category) {
      case "system": return <ShieldCheck className="w-5 h-5 text-blue-500" />;
      case "activity": return <MessageSquare className="w-5 h-5 text-[#ff4d4d]" />;
      case "announcement": return <Info className="w-5 h-5 text-amber-500" />;
    }
  };

  const categories: { label: string; value: AppNotification["category"] | "all" }[] = [
    { label: "All", value: "all" },
    { label: "System", value: "system" },
    { label: "Activity", value: "activity" },
    { label: "Announcements", value: "announcement" },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black font-friendly transition-colors duration-300">
      <main className="max-w-2xl mx-auto px-4 pt-24 pb-24">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Link 
              href="/"
              className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-900 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-black dark:text-white" />
            </Link>
            <h1 className="text-3xl font-bold text-black dark:text-white">Notifications</h1>
          </div>
          
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-zinc-900 hover:bg-gray-200 dark:hover:bg-zinc-800 rounded-full transition-colors group"
            >
              <CheckCircle2 className="w-4 h-4 text-green-500 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-semibold text-black dark:text-white">Mark all as read</span>
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-2 mb-8 overflow-x-auto pb-2 no-scrollbar">
          <Filter className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setFilter(cat.value)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                filter === cat.value
                  ? "bg-black dark:bg-white text-white dark:text-black shadow-lg shadow-black/10"
                  : "bg-gray-100 dark:bg-zinc-900 text-gray-500 hover:text-black dark:hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                onClick={() => markAsRead(notification.id)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer group relative ${
                  notification.read
                    ? "bg-white dark:bg-black border-gray-100 dark:border-zinc-900 opacity-60"
                    : "bg-gray-50 dark:bg-zinc-950 border-[#ff4d4d]/10 shadow-sm"
                }`}
              >
                {!notification.read && (
                  <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#ff4d4d] animate-pulse"></div>
                )}
                
                <div className="flex space-x-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    notification.read ? "bg-gray-100 dark:bg-zinc-900" : "bg-white dark:bg-zinc-900 shadow-sm"
                  }`}>
                    {getCategoryIcon(notification.category)}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className={`font-bold text-black dark:text-white ${notification.read ? "text-base" : "text-lg"}`}>
                        {notification.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-3">
                      {notification.message}
                    </p>
                    <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">
                      {formatDistanceToNow(new Date(notification.timestamp), { addSuffix: true })}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 bg-gray-50 dark:bg-zinc-950 rounded-full flex items-center justify-center mb-6">
                <Bell className="w-10 h-10 text-gray-300 dark:text-zinc-700" />
              </div>
              <h3 className="text-xl font-bold text-black dark:text-white mb-2">All caught up!</h3>
              <p className="text-gray-500 dark:text-gray-400 max-w-xs mx-auto">
                No new notifications in this category. We'll let you know when something happens.
              </p>
            </div>
        )}
      </div>
    </main>
  </div>
);

}
