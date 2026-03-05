"use client";

import { Check, Star, Crown, ShieldCheck, Zap, BarChart3, Globe, Sparkles, Link as LinkIcon, Infinity, Calendar } from "lucide-react";
import Link from "next/link";
import { useUser } from "@/context/UserContext";
import { motion } from "framer-motion";

export default function UpgradePage() {
  const { isPro, setIsPro } = useUser();

  const handleUpgrade = () => {
    setIsPro(true);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const features = [
    { title: "Verified Pro Badge", icon: ShieldCheck },
    { title: "Premium Profile Design", icon: Crown },
    { title: "Copyright Signature on Every Poem", icon: Star },
    { title: "Better Visibility in the Feed", icon: Sparkles },
    { title: "Connect with Your Followers", icon: Globe }
  ];

  const comparisons = [
    {
      type: "Standard Poet",
      features: [
        "Standard Profile",
        "Public Feed Visibility",
        "Unlimited Reading",
        "1 Tag Per Poem"
      ],
      isPro: false
    },
    {
      type: "Pro Poet",
      features: [
        "Verified Pro Badge",
        "Premium Author Design",
        "Copyright Text on Poems",
        "Extra Visibility in Feed",
        "Connect with Followers",
        "Accept Tips & Support",
        "Growth Analytics",
        "Exclusive Pro Feed",
        "Up to 3 Tags Per Poem",
        "Add Custom Links",
        "Unlimited Publishing",
        "New Features First"
      ],
      isPro: true
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black pt-20 pb-32 px-4 selection:bg-[#ff4d4d1a]">
        <div className="max-w-4xl mx-auto">
          {!isPro ? (
          <div className="space-y-32">
            {/* 1️⃣ Hero Section */}
            <motion.section 
              className="text-center space-y-8"
              initial="initial"
              animate="animate"
              variants={fadeInUp}
            >
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-black dark:text-white leading-[1.1]">
                  You’re Not Just Posting. <br />
                  <span className="text-[#ff4d4d] italic font-serif">You’re Publishing.</span>
                </h1>
                <p className="text-gray-500 dark:text-zinc-400 text-sm sm:text-base max-w-lg mx-auto leading-relaxed font-medium">
                  Upgrade to Pro and give your poetry the presence it deserves.
                </p>
              </div>

                <div className="pt-4 space-y-4">
                  <button
                    onClick={handleUpgrade}
                    className="bg-[#ff4d4d] text-white px-10 py-5 rounded-full font-bold text-sm tracking-tight hover:scale-[1.02] transition-transform active:scale-[0.98] shadow-2xl shadow-[#ff4d4d]/20"
                  >
                    Become a Pro Poet — $1.99/month
                  </button>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Cancel anytime.</p>
                </div>
            </motion.section>

            {/* 2️⃣ Features section */}
            <motion.section 
              className="max-w-2xl mx-auto space-y-12"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <h2 className="text-xs font-black uppercase tracking-[0.3em] text-center text-gray-400">As a Pro Poet, you get:</h2>
              <div className="grid gap-6">
                {features.map((feature, i) => (
                  <div key={i} className="flex items-center space-x-4 p-6 rounded-3xl bg-gray-50/50 dark:bg-zinc-900/30 border border-gray-100 dark:border-zinc-800/50">
                    <div className="w-10 h-10 rounded-2xl bg-[#ff4d4d1a] flex items-center justify-center">
                      <feature.icon className="w-5 h-5 text-[#ff4d4d]" />
                    </div>
                    <span className="text-sm font-bold text-black dark:text-white tracking-tight">{feature.title}</span>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* 3️⃣ Visual Comparison */}
            <motion.section 
              className="space-y-12"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                {comparisons.map((plan, i) => (
                  <div 
                    key={i} 
                    className={`p-8 rounded-[40px] border ${
                      plan.isPro 
                        ? "border-[#ff4d4d22] bg-[#ff4d4d05] dark:bg-[#ff4d4d0a] shadow-xl shadow-[#ff4d4d]/5" 
                        : "border-gray-100 dark:border-zinc-900 bg-white dark:bg-black"
                    }`}
                  >
                    <h3 className={`text-xl font-black mb-8 ${plan.isPro ? "text-[#ff4d4d]" : "text-black dark:text-white"}`}>
                      {plan.type}
                    </h3>
                    <ul className="space-y-4">
                      {plan.features.map((item, j) => (
                        <li key={j} className="flex items-start space-x-3 text-sm">
                          <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.isPro ? "text-[#ff4d4d]" : "text-gray-300"}`} strokeWidth={3} />
                          <span className={`${plan.isPro ? "text-black dark:text-white font-medium" : "text-gray-500 font-normal"}`}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* 4️⃣ Emotional Section */}
            <motion.section 
              className="text-center space-y-12"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="space-y-2">
                <p className="text-gray-400 font-serif italic text-lg">Some write for fun.</p>
                <p className="text-black dark:text-white font-serif italic text-lg">Some write to be remembered.</p>
              </div>
              <p className="text-xs font-black uppercase tracking-[0.3em] text-[#ff4d4d]">
                Pro is for poets who take their craft seriously.
              </p>
            </motion.section>

            {/* 5️⃣ Final CTA */}
            <motion.section 
              className="text-center py-20 bg-gray-50 dark:bg-zinc-900/50 rounded-[60px] border border-gray-100 dark:border-zinc-800 space-y-8"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="space-y-4">
                <h2 className="text-2xl font-black text-black dark:text-white uppercase tracking-tighter">Ready to step forward?</h2>
                <p className="text-gray-400 text-xs uppercase tracking-widest font-bold">Your voice deserves more than ordinary.</p>
              </div>
              <button
                onClick={handleUpgrade}
                className="bg-[#ff4d4d] text-white px-12 py-5 rounded-full font-bold text-sm tracking-tight hover:scale-[1.05] transition-transform active:scale-[0.98] shadow-2xl shadow-[#ff4d4d]/20"
              >
                Upgrade to Pro — $1.99/month
              </button>
            </motion.section>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-12"
          >
            <div className="bg-[#ff4d4d11] border border-[#ff4d4d22] rounded-[40px] p-12 text-center">
              <div className="w-24 h-24 bg-[#ff4d4d] rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-[#ff4d4d33]">
                <Crown className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-4xl font-black uppercase tracking-tighter text-[#ff4d4d] mb-3">You are a Pro Poet</h2>
              <p className="text-xs text-[#ff4d4d66] uppercase tracking-[0.2em] font-bold">
                Active Member since {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
            </div>

            <div className="space-y-8 max-w-2xl mx-auto">
              <div className="flex items-center justify-between px-2">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-black dark:text-white flex items-center">
                  <Calendar className="w-4 h-4 mr-3 text-[#ff4d4d]" />
                  Transaction History
                </h3>
              </div>
              
              <div className="grid gap-4">
                {[
                  { date: "Mar 04, 2026", amount: "$1.99", status: "Paid", ref: "WS-PR-2026-03" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-8 bg-gray-50/50 dark:bg-zinc-950/50 border border-gray-100 dark:border-zinc-900 rounded-[32px]">
                    <div>
                      <p className="text-xs font-black text-black dark:text-white mb-1 uppercase tracking-wider">{item.date}</p>
                      <p className="text-[9px] text-gray-400 uppercase tracking-widest font-bold">Ref: {item.ref}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-black dark:text-white">{item.amount}</p>
                      <span className="inline-block px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-[8px] font-black uppercase tracking-widest mt-2 border border-green-500/20">
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-12 space-y-6">
                <button
                  className="w-full bg-black dark:bg-white text-white dark:text-black py-6 rounded-3xl font-bold uppercase tracking-widest text-[10px] hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-xl shadow-black/5"
                >
                  Manage Subscription
                </button>
                <p className="text-center text-[10px] text-gray-400 uppercase tracking-widest cursor-pointer hover:text-red-500 transition-colors font-bold">
                  Cancel Authorship
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
