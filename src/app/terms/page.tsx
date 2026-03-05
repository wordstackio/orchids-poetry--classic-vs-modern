import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read the WordStack Terms of Service. Understand your rights and responsibilities when using the WordStack poetry platform.",
  openGraph: {
    title: "Terms of Service — WordStack",
    description: "WordStack Terms of Service — your rights and responsibilities on the platform.",
    url: "https://wordstack.app/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white pt-24 pb-32 px-6">
      <div className="max-w-3xl mx-auto">
        <Link 
          href="/" 
          className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-black/40 dark:text-white/40 hover:text-[#ff4d4d] transition-colors mb-8"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="flex items-center space-x-4 mb-12">
          <div className="p-3 bg-[#ff4d4d]/10 rounded-2xl">
            <Shield className="w-8 h-8 text-[#ff4d4d]" />
          </div>
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tighter">Terms of Use</h1>
            <p className="text-sm text-black/40 dark:text-white/40 font-bold uppercase tracking-widest">Last updated: March 4, 2026</p>
          </div>
        </div>

        <div className="space-y-12 prose dark:prose-invert max-w-none">
          <section>
            <h2 className="text-xl font-black uppercase tracking-tight mb-4 flex items-center">
              <span className="text-[#ff4d4d] mr-2">01.</span> Ownership & Rights
            </h2>
            <p className="text-black/60 dark:text-white/60 leading-relaxed">
              At WordStack, we believe your voice is yours alone. <strong>Poets retain full rights to their work.</strong> You are free to publish your poetry elsewhere, sell it, or do whatever you wish with your creations. By posting on WordStack, you grant us a non-exclusive license to display your work on our platform.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black uppercase tracking-tight mb-4 flex items-center">
              <span className="text-[#ff4d4d] mr-2">02.</span> Respect the Craft
            </h2>
            <p className="text-black/60 dark:text-white/60 leading-relaxed">
              Community is built on respect. Users must respect others' work. <strong>Plagiarism is strictly prohibited.</strong> Any user found passing off another's work as their own will be permanently removed from the platform.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black uppercase tracking-tight mb-4 flex items-center">
              <span className="text-[#ff4d4d] mr-2">03.</span> Eligibility
            </h2>
            <p className="text-black/60 dark:text-white/60 leading-relaxed">
              To ensure a safe environment for all creators, you must be <strong>at least 13 years old</strong> to use WordStack. If you are under 18, you should have parental permission to use the platform.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black uppercase tracking-tight mb-4 flex items-center">
              <span className="text-[#ff4d4d] mr-2">04.</span> Content Guidelines
            </h2>
            <p className="text-black/60 dark:text-white/60 leading-relaxed">
              WordStack is a place for artistic expression, but we maintain certain boundaries. <strong>No mature or explicit content</strong> is permitted. We also prohibit hate speech, harassment, or any content that promotes illegal activities.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black uppercase tracking-tight mb-4 flex items-center">
              <span className="text-[#ff4d4d] mr-2">05.</span> Account Responsibility
            </h2>
            <p className="text-black/60 dark:text-white/60 leading-relaxed">
              You are responsible for maintaining the security of your account. Any activity that happens under your profile is your responsibility.
            </p>
          </section>
        </div>

        <div className="mt-20 pt-12 border-t border-gray-100 dark:border-zinc-900 text-center">
          <p className="text-xs font-bold text-black/20 dark:text-white/20 uppercase tracking-[0.2em]">
            Thank you for being part of the WordStack community.
          </p>
        </div>
      </div>
    </div>
  );
}
