"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { 
  FileText, 
  Users, 
  MessageCircle, 
  ShieldAlert, 
  LayoutDashboard,
  ChevronRight,
  ArrowLeft,
  Settings,
  ShieldCheck,
  Search
} from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isAdmin } = useUser();

    const menuItems = [
      { id: "overview", label: "Overview", href: "/dashboard", icon: LayoutDashboard },
      { id: "poems", label: "My Poems", href: "/dashboard/poems", icon: FileText },
      { id: "social", label: "Social", href: "/dashboard/social", icon: Users },
      { id: "comments", label: "Community", href: "/dashboard/comments", icon: MessageCircle },
      { id: "safety", label: "Safety", href: "/dashboard/safety", icon: ShieldAlert },
    ];
  
    return (
      <div className="min-h-screen bg-white dark:bg-black font-friendly">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row min-h-screen">
          {/* Sidebar Nav */}
          <aside className="w-full md:w-64 md:sticky md:top-24 h-auto md:h-fit p-6 space-y-1">
            <div className="mb-8 hidden md:block">
              <h1 className="text-2xl font-black text-black dark:text-white uppercase tracking-tighter">Dashboard</h1>
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Poet Workspace</p>
            </div>
  
            <nav className="flex md:flex-col overflow-x-auto md:overflow-visible -mx-6 md:mx-0 px-6 md:px-0 no-scrollbar space-x-2 md:space-x-0 pb-4">
              {menuItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all whitespace-nowrap md:whitespace-normal flex-shrink-0 md:flex-shrink-1 ${
                      isActive 
                        ? "bg-gray-50 dark:bg-zinc-950 text-black dark:text-white border border-gray-100 dark:border-zinc-900 shadow-sm" 
                        : "text-gray-400 hover:text-black dark:hover:text-white"
                    }`}
                  >
                    <item.icon className={`w-4 h-4 ${isActive ? "text-[#ff4d4d]" : "text-gray-300 dark:text-zinc-700"}`} />
                    <span className="text-[11px] font-black uppercase tracking-widest">{item.label}</span>
                    {isActive && <ChevronRight className="w-3 h-3 ml-auto hidden md:block opacity-20" />}
                  </Link>
                );
              })}
  
              {isAdmin && (
                <div className="pt-6 mt-6 border-t border-gray-50 dark:border-zinc-900 hidden md:block">
                  <Link 
                    href="/admin" 
                    className="flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-[#ff4d4d] transition-colors group"
                  >
                    <ShieldCheck className="w-4 h-4 text-gray-300 group-hover:text-[#ff4d4d] transition-colors" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Admin Portal</span>
                  </Link>
                </div>
              )}
            </nav>


          <div className="pt-8 mt-8 border-t border-gray-50 dark:border-zinc-900 hidden md:block">
             <Link href="/" className="flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-black dark:hover:text-white transition-colors group">
               <ArrowLeft className="w-4 h-4 text-gray-300 group-hover:-translate-x-1 transition-transform" />
               <span className="text-[10px] font-black uppercase tracking-widest">Back to Site</span>
             </Link>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-6 md:p-12 md:border-l border-gray-100 dark:border-zinc-900 min-h-[calc(100vh-100px)] pb-32">
          {children}
        </main>
      </div>
    </div>
  );
}
