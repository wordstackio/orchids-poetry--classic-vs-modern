"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { ShieldCheck, Lock, ArrowRight, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { adminLogin } = useUser();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = adminLogin(password);
    if (success) {
      router.push("/admin/hub");
    } else {
      setError("Invalid administrative credentials");
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black font-friendly flex flex-col items-center justify-center p-6">
      <div className="max-w-sm w-full space-y-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-50 dark:bg-red-900/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-8 h-8 text-[#ff4d4d]" />
          </div>
          <h1 className="text-3xl font-black text-black dark:text-white uppercase tracking-tighter">Admin Portal</h1>
          <p className="text-xs font-black uppercase tracking-widest text-gray-400 mt-2">WordStack Moderation & Management</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Lock className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Admin Password"
              className="block w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl text-sm focus:ring-2 focus:ring-[#ff4d4d] focus:border-transparent transition-all outline-none"
              required
            />
          </div>

          {error && (
            <div className="flex items-center space-x-2 text-red-500 text-[10px] font-black uppercase tracking-widest bg-red-50 dark:bg-red-900/10 p-3 rounded-xl border border-red-100 dark:border-red-900/20">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-black dark:bg-white text-white dark:text-black py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center space-x-2 hover:opacity-90 transition-opacity active:scale-[0.98]"
          >
            <span>Authenticate</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center pt-8">
          <Link href="/" className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-black dark:hover:text-white transition-colors">
            Return to Public Site
          </Link>
        </div>
      </div>
    </div>
  );
}
