import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, Zap, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "Read the WordStack Refund Policy for Pro subscriptions. Understand our cancellation and refund terms.",
  openGraph: {
    title: "Refund Policy — WordStack",
    description: "WordStack Pro subscription refund and cancellation policy.",
    url: "https://wordstack.app/refund-policy",
  },
};

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white pt-24 pb-32 px-6 font-geist">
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
            <Zap className="w-8 h-8 text-[#ff4d4d]" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tighter">Refund Policy</h1>
            <p className="text-sm text-black/40 dark:text-white/40 font-bold uppercase tracking-widest">For WordStack Pro Users</p>
          </div>
        </div>

        <div className="space-y-12">
          <section className="bg-gray-50 dark:bg-zinc-950 p-8 rounded-3xl border border-gray-100 dark:border-zinc-900">
            <h2 className="text-xl font-black uppercase tracking-tight mb-6 flex items-center">
              <span className="text-[#ff4d4d] mr-2">01.</span> Initial Purchase Refunds
            </h2>
            <div className="flex items-start space-x-4">
              <div className="mt-1">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              </div>
              <p className="text-black/60 dark:text-white/60 leading-relaxed font-medium">
                We offer a full refund for WordStack Pro within <strong>24 hours of the initial purchase</strong>. If you feel the platform isn't right for you, contact us within this window for a hassle-free refund.
              </p>
            </div>
          </section>

          <section className="bg-gray-50 dark:bg-zinc-950 p-8 rounded-3xl border border-gray-100 dark:border-zinc-900">
            <h2 className="text-xl font-black uppercase tracking-tight mb-6 flex items-center">
              <span className="text-[#ff4d4d] mr-2">02.</span> Renewal Payments
            </h2>
            <p className="text-black/60 dark:text-white/60 leading-relaxed font-medium pl-9">
              WordStack Pro subscriptions are non-refundable after the initial 24-hour period. <strong>No refunds will be issued for automatic renewal payments.</strong> You are responsible for managing your subscription before the renewal date.
            </p>
          </section>

          <section className="bg-gray-50 dark:bg-zinc-950 p-8 rounded-3xl border border-gray-100 dark:border-zinc-900">
            <h2 className="text-xl font-black uppercase tracking-tight mb-6 flex items-center">
              <span className="text-[#ff4d4d] mr-2">03.</span> Cancellations
            </h2>
            <p className="text-black/60 dark:text-white/60 leading-relaxed font-medium pl-9">
              You can cancel your subscription at any time. <strong>Cancellation will stop future billing</strong>, but you will retain Pro access for the remainder of your current billing period. No partial refunds will be given.
            </p>
          </section>

          <section className="bg-gray-50 dark:bg-zinc-950 p-8 rounded-3xl border border-gray-100 dark:border-zinc-900">
            <h2 className="text-xl font-black uppercase tracking-tight mb-6 flex items-center">
              <span className="text-[#ff4d4d] mr-2">04.</span> Billing Errors
            </h2>
            <p className="text-black/60 dark:text-white/60 leading-relaxed font-medium pl-9">
              If you notice a billing error (e.g., duplicate charges), we will <strong>correct it immediately</strong> once verified. Please reach out to our support team with details of the transaction.
            </p>
          </section>
        </div>

        <div className="mt-20 pt-12 border-t border-gray-100 dark:border-zinc-900 text-center">
          <p className="text-[10px] font-black text-black/20 dark:text-white/20 uppercase tracking-[0.3em]">
            Fairness is our policy.
          </p>
        </div>
      </div>
    </div>
  );
}
