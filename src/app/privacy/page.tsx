import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the WordStack Privacy Policy. Learn how we collect, use, and protect your data on the WordStack poetry platform.",
  openGraph: {
    title: "Privacy Policy — WordStack",
    description: "How WordStack collects, uses, and protects your personal data.",
    url: "https://wordstack.app/privacy",
  },
};

export default function PrivacyPage() {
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
            <Lock className="w-8 h-8 text-[#ff4d4d]" />
          </div>
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tighter">Privacy Policy</h1>
            <p className="text-sm text-black/40 dark:text-white/40 font-bold uppercase tracking-widest">Your data, your craft.</p>
          </div>
        </div>

        <div className="space-y-12">
          <section>
            <h2 className="text-xl font-black uppercase tracking-tight mb-4 flex items-center">
              <span className="text-[#ff4d4d] mr-2">01.</span> Data Collection
            </h2>
            <p className="text-black/60 dark:text-white/60 leading-relaxed">
              We collect only the essential information needed to run WordStack. This includes your account details (email, username) and the content you choose to publish or save. 
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black uppercase tracking-tight mb-4 flex items-center">
              <span className="text-[#ff4d4d] mr-2">02.</span> How We Use Your Data
            </h2>
            <p className="text-black/60 dark:text-white/60 leading-relaxed">
              Your information is used to personalize your experience, enable sharing features, and process subscriptions. We never sell your personal data to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black uppercase tracking-tight mb-4 flex items-center">
              <span className="text-[#ff4d4d] mr-2">03.</span> Security
            </h2>
            <p className="text-black/60 dark:text-white/60 leading-relaxed">
              We implement industry-standard security measures to protect your data. While no system is 100% secure, we are committed to safeguarding your account and your poetry.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black uppercase tracking-tight mb-4 flex items-center">
              <span className="text-[#ff4d4d] mr-2">04.</span> Cookies
            </h2>
            <p className="text-black/60 dark:text-white/60 leading-relaxed">
              WordStack uses cookies to keep you logged in and remember your preferences (like theme mode and notification settings).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black uppercase tracking-tight mb-4 flex items-center">
              <span className="text-[#ff4d4d] mr-2">05.</span> Your Rights
            </h2>
            <p className="text-black/60 dark:text-white/60 leading-relaxed">
              You have the right to access, update, or delete your data at any time. You can export your poems (with a Pro subscription) or delete your entire account through the settings menu.
            </p>
          </section>
        </div>

        <div className="mt-20 pt-12 border-t border-gray-100 dark:border-zinc-900 text-center">
          <p className="text-xs font-bold text-black/20 dark:text-white/20 uppercase tracking-[0.2em]">
            WordStack: Built with privacy in mind.
          </p>
        </div>
      </div>
    </div>
  );
}
