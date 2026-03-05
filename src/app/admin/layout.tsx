"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { 
  FileText, 
  Users, 
  MessageCircle, 
  ShieldAlert, 
  LayoutDashboard,
  ChevronRight,
  ArrowLeft,
  ShieldCheck,
  LogOut
} from "lucide-react";
import { useEffect } from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAdminAuthenticated, adminLogout } = useUser();

  // Guard the admin routes
  useEffect(() => {
    if (!isAdminAuthenticated && pathname !== "/admin") {
      router.push("/admin");
    }
  }, [isAdminAuthenticated, pathname, router]);

  if (!isAdminAuthenticated && pathname !== "/admin") {
    return null;
  }

  // If we are on the login page, don't show the sidebar layout
  if (pathname === "/admin") {
    return <>{children}</>;
  }

    const adminItems = [
      { id: "admin-overview", label: "Admin Hub", href: "/admin/hub", icon: ShieldCheck },
      { id: "admin-poets", label: "Manage Poets", href: "/admin/poets", icon: Users },
      { id: "admin-poems", label: "Manage Poems", href: "/admin/poems", icon: FileText },
      { id: "admin-tags", label: "Manage Tags", href: "/admin/tags", icon: LayoutDashboard },
      { id: "admin-updates", label: "Manage Updates", href: "/admin/updates", icon: MessageCircle },
      { id: "admin-reports", label: "Reports", href: "/admin/reports", icon: ShieldAlert },
    ];


  return (
    <div className="min-h-screen bg-white dark:bg-black font-friendly">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row min-h-screen">
        {/* Admin Sidebar */}
        <aside className="w-full md:w-64 md:sticky md:top-24 h-auto md:h-fit p-6 space-y-1">
          <div className="mb-8 hidden md:block">
            <h1 className="text-2xl font-black text-black dark:text-white uppercase tracking-tighter">Admin Hub</h1>
            <p className="text-[10px] font-black uppercase tracking-widest text-[#ff4d4d]">Platform Oversight</p>
          </div>

          <nav className="flex md:flex-col overflow-x-auto md:overflow-visible -mx-6 md:mx-0 px-6 md:px-0 no-scrollbar space-x-2 md:space-x-0 pb-4">
            {adminItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all whitespace-nowrap md:whitespace-normal flex-shrink-0 md:flex-shrink-1 ${
                    isActive 
                      ? "bg-red-50/50 dark:bg-red-900/5 text-black dark:text-white border border-red-100 dark:border-red-900/10 shadow-sm" 
                      : "text-gray-400 hover:text-black dark:hover:text-white"
                  }`}
                >
                  <item.icon className={`w-4 h-4 ${isActive ? "text-[#ff4d4d]" : "text-gray-300 dark:text-zinc-700"}`} />
                  <span className="text-[11px] font-black uppercase tracking-widest">{item.label}</span>
                  {isActive && <ChevronRight className="w-3 h-3 ml-auto hidden md:block opacity-20" />}
                </Link>
              );
            })}
          </nav>

          <div className="pt-8 mt-8 border-t border-gray-50 dark:border-zinc-900 hidden md:block space-y-2">
             <button 
               onClick={() => {
                 adminLogout();
                 router.push("/admin");
               }}
               className="w-full flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-red-500 transition-colors group"
             >
               <LogOut className="w-4 h-4 text-gray-300 group-hover:text-red-400 transition-colors" />
               <span className="text-[10px] font-black uppercase tracking-widest text-left">Sign Out</span>
             </button>
             <Link href="/" className="flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-black dark:hover:text-white transition-colors group">
               <ArrowLeft className="w-4 h-4 text-gray-300 group-hover:-translate-x-1 transition-transform" />
               <span className="text-[10px] font-black uppercase tracking-widest">Exit Admin Portal</span>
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
