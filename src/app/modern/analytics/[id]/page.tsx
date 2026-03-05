"use client";

import { useParams, useRouter } from "next/navigation";
import { MOCK_POETS, MOCK_POEMS } from "@/types";
import { useScrollHeader } from "@/hooks/useScrollHeader";
import {
  ArrowLeft,
  Eye,
  Heart,
  Bookmark,
  MessageSquare,
  TrendingUp,
  Users,
  FileText,
  Lock,
} from "lucide-react";
import Link from "next/link";

// Simulated per-poem analytics for the dashboard
const POEM_STATS = [
  { views: 5200, likes: 1400, saves: 340, comments: 87 },
  { views: 4100, likes: 1100, saves: 280, comments: 62 },
  { views: 3200, likes: 900,  saves: 230, comments: 44 },
];

// Simulated 7-day trend data (relative units 0-100)
const TREND_DATA = [38, 52, 47, 63, 71, 68, 84];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function Sparkline({ data }: { data: number[] }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const W = 280, H = 64, pad = 4;
  const pts = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (W - pad * 2);
    const y = H - pad - ((v - min) / range) * (H - pad * 2);
    return `${x},${y}`;
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" preserveAspectRatio="none">
      <polyline
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts.join(" ")}
        className="text-black dark:text-white"
      />
      {pts.map((pt, i) => {
        const [x, y] = pt.split(",");
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="3"
            className="fill-black dark:fill-white"
          />
        );
      })}
    </svg>
  );
}

function BarChart({ data, labels }: { data: number[]; labels: string[] }) {
  const max = Math.max(...data);
  return (
    <div className="flex items-end gap-2 h-24">
      {data.map((v, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div
            className="w-full bg-black dark:bg-white rounded-sm transition-all"
            style={{ height: `${(v / max) * 80}px` }}
          />
          <span className="text-[8px] font-bold uppercase opacity-30">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

export default function AnalyticsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const poet = MOCK_POETS[id];
  const isVisible = useScrollHeader();

  if (!poet) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-2xl font-serif">Poet not found.</p>
      </div>
    );
  }

  // Gate: non-pro sees an upgrade wall
  if (!poet.isPro) {
    return (
      <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white flex flex-col items-center justify-center px-8 text-center gap-6">
        <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-zinc-900 flex items-center justify-center">
          <Lock size={28} strokeWidth={1.5} className="opacity-40" />
        </div>
        <h1 className="text-2xl font-serif font-bold">Analytics is a Pro feature</h1>
        <p className="text-base opacity-50 max-w-xs leading-relaxed">
          Upgrade to WordStack Pro to unlock detailed views, likes, saves, and engagement trends for all your poems.
        </p>
        <Link
          href="/upgrade"
          className="bg-black dark:bg-white text-white dark:text-black px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:opacity-80 transition-opacity"
        >
          Upgrade for $1.99 / mo
        </Link>
        <button onClick={() => router.back()} className="text-xs opacity-40 hover:opacity-70 underline">
          Go back
        </button>
      </div>
    );
  }

  const poetPoems = MOCK_POEMS.filter((p) => p.authorId === id);
  const a = poet.analytics!;

  // Derived stats
  const totalComments = POEM_STATS.slice(0, poetPoems.length).reduce((s, p) => s + p.comments, 0);
  const engagementRate = (((a.likes + a.saves) / a.views) * 100).toFixed(1);

  const statCards = [
    { label: "Total Views",   value: a.views.toLocaleString(),   icon: Eye,         delta: "+12%" },
    { label: "Total Likes",   value: a.likes.toLocaleString(),   icon: Heart,       delta: "+8%"  },
    { label: "Total Saves",   value: a.saves.toLocaleString(),   icon: Bookmark,    delta: "+21%" },
    { label: "Comments",      value: totalComments.toLocaleString(), icon: MessageSquare, delta: "+5%" },
    { label: "Engagement",    value: `${engagementRate}%`,       icon: TrendingUp,  delta: "+3%"  },
    { label: "Followers",     value: poet.followersCount.toLocaleString(), icon: Users, delta: "+34" },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white pb-24">
      {/* Header */}
      <header className={`sticky top-[64px] z-30 bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-gray-100 dark:border-zinc-900 px-4 py-3 transition-all duration-500 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-[calc(100%+64px)]"}`}>
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="p-2 -ml-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
          >
            <ArrowLeft size={22} strokeWidth={1.5} />
          </button>
          <div className="text-center">
            <h2 className="text-sm font-bold tracking-widest uppercase">Analytics</h2>
            <p className="text-[10px] opacity-40 uppercase tracking-tighter">{poet.name}</p>
          </div>
          <span className="text-[10px] bg-black dark:bg-white text-white dark:text-black px-2 py-0.5 rounded-full font-black uppercase tracking-tighter">
            PRO
          </span>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 pt-8 space-y-12">

        {/* Period label */}
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Last 30 days</p>
          <p className="text-[10px] font-bold opacity-30">Updated just now</p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 gap-4">
          {statCards.map(({ label, value, icon: Icon, delta }) => (
            <div key={label} className="p-5 bg-gray-50 dark:bg-zinc-900 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <Icon size={16} strokeWidth={1.5} className="opacity-40" />
                <span className="text-[10px] font-bold text-green-600 dark:text-green-400">{delta}</span>
              </div>
              <p className="text-2xl font-bold tracking-tight">{value}</p>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">{label}</p>
            </div>
          ))}
        </div>

        {/* Views trend chart */}
        <div className="space-y-4">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">
            Views this week
          </h3>
          <div className="p-6 bg-gray-50 dark:bg-zinc-900 rounded-2xl space-y-4">
            <Sparkline data={TREND_DATA} />
            <div className="flex justify-between">
              {DAYS.map((d) => (
                <span key={d} className="text-[8px] font-bold uppercase opacity-30">{d}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Engagement bar chart */}
        <div className="space-y-4">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">
            Daily engagement (last 7 days)
          </h3>
          <div className="p-6 bg-gray-50 dark:bg-zinc-900 rounded-2xl">
            <BarChart data={[24, 38, 29, 51, 44, 60, 55]} labels={DAYS} />
          </div>
        </div>

        {/* Per-poem breakdown */}
        <div className="space-y-4">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 flex items-center gap-2">
            <FileText size={12} />
            Per poem breakdown
          </h3>
          <div className="space-y-3">
            {poetPoems.map((poem, i) => {
              const ps = POEM_STATS[i] ?? POEM_STATS[0];
              return (
                <Link key={poem.id} href={`/modern/poem/${poem.id}`}>
                  <div className="p-5 bg-gray-50 dark:bg-zinc-900 rounded-2xl hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors">
                    <p
                      className="font-serif font-bold mb-3 leading-snug"
                      style={{ fontFamily: "var(--font-source-serif)" }}
                    >
                      {poem.title}
                    </p>
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { label: "Views",    value: ps.views,    icon: Eye },
                        { label: "Likes",    value: ps.likes,    icon: Heart },
                        { label: "Saves",    value: ps.saves,    icon: Bookmark },
                        { label: "Comments", value: ps.comments, icon: MessageSquare },
                      ].map(({ label, value, icon: Icon }) => (
                        <div key={label} className="text-center">
                          <Icon size={12} className="mx-auto mb-1 opacity-30" />
                          <p className="text-sm font-bold">{value.toLocaleString()}</p>
                          <p className="text-[8px] uppercase font-bold opacity-30">{label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Footer note */}
        <div className="flex items-center gap-2 text-[10px] font-bold opacity-20 uppercase tracking-widest pb-4">
          <TrendingUp size={12} />
          Analytics exclusive to WordStack Pro
        </div>
      </div>
    </div>
  );
}
