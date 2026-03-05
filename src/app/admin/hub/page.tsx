"use client";

import { useUser } from "@/context/UserContext";
import { 
  Users, 
  FileText, 
  MessageCircle, 
  ShieldAlert, 
  Zap, 
  ArrowUpRight,
  TrendingUp,
  Activity
} from "lucide-react";
import Link from "next/link";

export default function AdminOverviewPage() {
  const { allPoets, allPoems, allUpdates, reportedPoets, allClassics } = useUser();

  const stats = [
    { label: "Total Poets", value: allPoets.length, icon: Users, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-900/10" },
    { label: "Total Poems", value: allPoems.length, icon: FileText, color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-900/10" },
    { label: "Classics", value: allClassics?.length || 0, icon: FileText, color: "text-indigo-500", bg: "bg-indigo-50 dark:bg-indigo-900/10" },
    { label: "Active Reports", value: reportedPoets.length, icon: ShieldAlert, color: "text-red-500", bg: "bg-red-50 dark:bg-red-900/10" },
  ];

  return (
    <div className="space-y-12 font-friendly">
      <header>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-lg bg-black dark:bg-white flex items-center justify-center">
            <Activity className="w-5 h-5 text-white dark:text-black" />
          </div>
          <h2 className="text-3xl font-black text-black dark:text-white uppercase tracking-tighter">Admin Hub</h2>
        </div>
        <p className="text-gray-500 dark:text-zinc-500 text-sm font-medium italic leading-relaxed">
          Platform-wide management and performance overview.
        </p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="p-8 bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-[32px] shadow-sm group hover:border-[#ff4d4d]/20 transition-all">
            <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1">{stat.label}</p>
            <div className="flex items-end justify-between">
              <h3 className="text-4xl font-black text-black dark:text-white tracking-tighter">{stat.value}</h3>
              <div className="flex items-center gap-1 text-[#ff4d4d] mb-1">
                <TrendingUp size={14} />
                <span className="text-[10px] font-bold">+12%</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Actions */}
        <div className="p-8 bg-gray-50 dark:bg-zinc-950 rounded-[40px] border border-gray-100 dark:border-zinc-900 space-y-6">
          <h4 className="text-sm font-black uppercase tracking-widest text-black dark:text-white">Quick Management</h4>
            <div className="grid grid-cols-2 gap-4">
              <Link 
                href="/admin/poets"
                className="p-6 bg-white dark:bg-black rounded-3xl border border-gray-100 dark:border-zinc-900 flex flex-col items-center text-center gap-3 hover:shadow-md transition-all group"
              >
                <Users className="w-6 h-6 text-gray-400 group-hover:text-[#ff4d4d] transition-colors" />
                <span className="text-[10px] font-black uppercase tracking-widest">Poets</span>
              </Link>
              <Link 
                href="/admin/poems"
                className="p-6 bg-white dark:bg-black rounded-3xl border border-gray-100 dark:border-zinc-900 flex flex-col items-center text-center gap-3 hover:shadow-md transition-all group"
              >
                <FileText className="w-6 h-6 text-gray-400 group-hover:text-[#ff4d4d] transition-colors" />
                <span className="text-[10px] font-black uppercase tracking-widest">Poems</span>
              </Link>
              <Link 
                href="/admin/updates"
                className="p-6 bg-white dark:bg-black rounded-3xl border border-gray-100 dark:border-zinc-900 flex flex-col items-center text-center gap-3 hover:shadow-md transition-all group"
              >
                <MessageCircle className="w-6 h-6 text-gray-400 group-hover:text-[#ff4d4d] transition-colors" />
                <span className="text-[10px] font-black uppercase tracking-widest">Updates</span>
              </Link>
              <Link 
                href="/admin/reports"
                className="p-6 bg-white dark:bg-black rounded-3xl border border-gray-100 dark:border-zinc-900 flex flex-col items-center text-center gap-3 hover:shadow-md transition-all group"
              >
                <ShieldAlert className="w-6 h-6 text-gray-400 group-hover:text-[#ff4d4d] transition-colors" />
                <span className="text-[10px] font-black uppercase tracking-widest">Reports</span>
              </Link>
              <Link 
                href="/admin/classics"
                className="p-6 bg-white dark:bg-black rounded-3xl border border-gray-100 dark:border-zinc-900 flex flex-col items-center text-center gap-3 hover:shadow-md transition-all group"
              >
                <FileText className="w-6 h-6 text-gray-400 group-hover:text-[#ff4d4d] transition-colors" />
                <span className="text-[10px] font-black uppercase tracking-widest">Classics</span>
              </Link>
            </div>
          </div>
  
          {/* Recent Reports Preview */}
          <div className="p-8 bg-white dark:bg-black rounded-[40px] border border-gray-100 dark:border-zinc-900 space-y-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black uppercase tracking-widest text-black dark:text-white">Recent Reports</h4>
              <Link href="/admin/reports" className="text-[10px] font-black uppercase tracking-widest text-[#ff4d4d] flex items-center gap-1 hover:underline">
                View All <ArrowUpRight size={12} />
              </Link>
            </div>
            
            <div className="space-y-4">
              {reportedPoets.slice(0, 3).map((report, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-transparent hover:border-gray-100 dark:hover:border-zinc-900 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
                      <ShieldAlert className="w-4 h-4 text-red-500" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-black dark:text-white">{report.poetName}</p>
                      <p className="text-[9px] text-gray-400 truncate max-w-[140px]">{report.reason}</p>
                    </div>
                  </div>
                  <Link href="/admin/reports" className="w-8 h-8 rounded-xl bg-white dark:bg-black flex items-center justify-center border border-gray-100 dark:border-zinc-900 text-gray-400 hover:text-black dark:hover:text-white transition-all shadow-sm">
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              ))}

            {reportedPoets.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-300">No pending reports</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
