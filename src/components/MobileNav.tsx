"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Users, Library, Bell } from "lucide-react";

export default function MobileNav() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  const navItems = [
    { label: "FEED", icon: LayoutGrid, href: "/modern" },
    { label: "POETS", icon: Users, href: "/modern/poets" },
    { label: "CLASSICS", icon: Library, href: "/classics" },
    { label: "UPDATES", icon: Bell, href: "/updates" },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-t border-gray-100 dark:border-zinc-900 px-6 py-3 z-50">
      <div className="flex items-center justify-between max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center space-y-1 transition-colors ${
                isActive ? "text-[#ff4d4d]" : "text-gray-400 hover:text-black dark:hover:text-white"
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 1.5} />
              <span className="text-[10px] font-black tracking-tighter uppercase">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
