import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, Mail, MessageSquare, Send } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the WordStack team. We'd love to hear from you — feedback, questions, or partnership enquiries.",
  openGraph: {
    title: "Contact WordStack",
    description: "Reach out to the WordStack team with questions or feedback.",
    url: "https://wordstack.app/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white pt-24 pb-32 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <Link 
          href="/" 
          className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-black/40 dark:text-white/40 hover:text-[#ff4d4d] transition-colors mb-12"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="flex justify-center mb-12">
          <div className="p-3 bg-[#ff4d4d]/10 rounded-2xl">
            <MessageSquare className="w-8 h-8 text-[#ff4d4d]" />
          </div>
        </div>

        <h1 className="text-5xl font-black uppercase tracking-tighter mb-6">Let's Connect</h1>
        <p className="text-lg text-black/40 dark:text-white/40 font-bold uppercase tracking-widest mb-16">
          Have a question or feedback? We'd love to hear from you.
        </p>

        <div className="grid grid-cols-1 gap-8 max-w-lg mx-auto mb-20">
          <div className="p-10 bg-gray-50 dark:bg-zinc-950 rounded-3xl border border-gray-100 dark:border-zinc-900 group">
            <div className="p-3 bg-white dark:bg-black rounded-2xl w-fit mx-auto mb-6 shadow-sm border border-gray-100 dark:border-zinc-900 group-hover:scale-110 transition-transform">
              <Mail className="w-6 h-6 text-[#ff4d4d]" />
            </div>
            <h3 className="text-lg font-black uppercase tracking-tight mb-4">Email Us</h3>
            <p className="text-sm text-black/60 dark:text-white/60 mb-8 leading-relaxed">
              For support, inquiries, or just to say hello, send us an email at:
            </p>
            <a 
              href="mailto:hello@wordstack.io"
              className="inline-flex items-center space-x-3 bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-widest hover:scale-105 transition-all group/btn"
            >
              <Send className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
              <span>hello@wordstack.io</span>
            </a>
          </div>
        </div>

        <div className="mt-20 pt-12 border-t border-gray-100 dark:border-zinc-900 text-center">
          <p className="text-[10px] font-black text-black/20 dark:text-white/20 uppercase tracking-[0.5em]">
            Responses typically within 24 hours.
          </p>
        </div>
      </div>
    </div>
  );
}
