"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { 
  ArrowRight, 
  ChevronDown, 
  Feather,
  Globe,
  PenTool,
  BookOpen
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative bg-white dark:bg-black text-zinc-900 dark:text-zinc-50 overflow-x-hidden transition-colors duration-500">
      
      {/* Hero Section - Minimal & Premium */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <BrandTyping />
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-serif italic text-xl sm:text-2xl md:text-3xl text-zinc-500 dark:text-zinc-400 mb-12"
          >
            Elegance in every verse.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Link 
              href="/modern" 
              className="px-10 py-4 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-full font-medium text-lg hover:scale-105 transition-transform"
            >
              Explore Modern
            </Link>
            <Link 
              href="/classics" 
              className="px-10 py-4 border border-zinc-200 dark:border-zinc-800 rounded-full font-medium text-lg hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
            >
              The Archives
            </Link>
          </motion.div>
        </motion.div>

          {/* Scroll Indicator Removed */}
        </section>

      {/* Walkthrough Sections */}
      <div className="max-w-5xl mx-auto px-6 space-y-48 md:space-y-64 pb-64">
        
        {/* Step 1: The Archive */}
        <WalkthroughSection 
          index="01"
          title="The Archive"
          description="A curated journey through the minds of history's masters. From Frost to Angelou, rediscover the foundations of human expression."
          icon={<BookOpen className="text-zinc-400 dark:text-zinc-600" size={32} strokeWidth={1.5} />}
          link="/classics"
          linkText="Visit the Archive"
          visual={
            <div className="w-full aspect-square flex items-center justify-center bg-zinc-50 dark:bg-zinc-900/50 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 p-12">
              <div className="space-y-4 w-full">
                <div className="h-[1px] w-full bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-[1px] w-3/4 bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-[1px] w-full bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-[1px] w-1/2 bg-zinc-400 dark:bg-zinc-600" />
              </div>
            </div>
          }
        />

        {/* Step 2: The Stream */}
        <WalkthroughSection 
          index="02"
          title="The Stream"
          description="New voices emerge from every corner of the globe. Experience the raw energy and unfiltered beauty of modern poetry."
          icon={<Globe className="text-zinc-400 dark:text-zinc-600" size={32} strokeWidth={1.5} />}
          link="/modern"
          linkText="Hear the Voices"
          reverse
          visual={
            <div className="w-full aspect-square flex items-center justify-center bg-zinc-50 dark:bg-zinc-900/50 rounded-full border border-zinc-100 dark:border-zinc-800 p-12 overflow-hidden relative">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 opacity-[0.05] dark:opacity-[0.1] border-2 border-dashed border-zinc-900 dark:border-white m-12 rounded-full"
              />
              <div className="relative z-10 flex gap-4">
                <div className="w-12 h-12 rounded-full bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
                <div className="w-12 h-12 rounded-full bg-zinc-300 dark:bg-zinc-700 animate-pulse delay-75" />
                <div className="w-12 h-12 rounded-full bg-zinc-400 dark:bg-zinc-600 animate-pulse delay-150" />
              </div>
            </div>
          }
        />

        {/* Step 3: The Canvas */}
        <WalkthroughSection 
          index="03"
          title="The Canvas"
          description="A minimalist sanctuary designed for deep focus. Your legacy is built here, one word at a time, on a canvas of pure intention."
          icon={<PenTool className="text-zinc-400 dark:text-zinc-600" size={32} strokeWidth={1.5} />}
          link="/modern" // Should probably be a 'create' route if it existed
          linkText="Start Writing"
          visual={
            <div className="w-full aspect-square flex items-center justify-center bg-zinc-950 rounded-[3rem] p-12 shadow-2xl">
              <div className="space-y-6 w-full max-w-xs">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  className="h-px bg-zinc-800"
                />
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "80%" }}
                  transition={{ duration: 1.5, delay: 0.2, ease: "easeInOut" }}
                  className="h-px bg-zinc-800"
                />
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "90%" }}
                  transition={{ duration: 1.5, delay: 0.4, ease: "easeInOut" }}
                  className="h-px bg-zinc-800"
                />
              </div>
            </div>
          }
        />

      </div>

      {/* Final Destination */}
      <section className="py-64 bg-zinc-50 dark:bg-zinc-950 text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="font-playfair text-6xl md:text-8xl font-medium mb-12 tracking-tight">
            Your legacy begins tonight.
          </h2>
          <Link 
            href="/modern" 
            className="group inline-flex items-center gap-6 px-16 py-8 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-full font-bold text-2xl hover:scale-105 transition-all shadow-xl"
          >
            Sign Up Free <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-zinc-100 dark:border-zinc-900 text-center opacity-40">
        <div className="max-w-4xl mx-auto px-6">
           <p className="text-sm font-medium tracking-[0.3em] uppercase">WordStack © 2026</p>
        </div>
      </footer>
    </main>
    );
}

function BrandTyping() {
  const brandName = "WordStack";
  const [displayText, setDisplayText] = useState("");
  
  useEffect(() => {
    let index = 0;
    let isDeleting = false;
    let timeoutId: any;

    const tick = () => {
      const fullText = brandName;
      const updatedText = isDeleting
        ? fullText.substring(0, index - 1)
        : fullText.substring(0, index + 1);

      setDisplayText(updatedText);

      if (!isDeleting && updatedText === fullText) {
        // Full word reached, wait then delete
        isDeleting = true;
        index = fullText.length;
        timeoutId = setTimeout(tick, 3000); // Wait 3s at the full word
      } else if (isDeleting && updatedText === "") {
        // Emptied word reached, wait then type again
        isDeleting = false;
        index = 0;
        timeoutId = setTimeout(tick, 1000); // Wait 1s at empty word
      } else {
        // Typing or deleting progress
        index = isDeleting ? index - 1 : index + 1;
        const delta = isDeleting ? 150 : 250; // Slowly type
        timeoutId = setTimeout(tick, delta);
      }
    };

    timeoutId = setTimeout(tick, 1000);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <motion.h1 
      className="font-playfair text-7xl sm:text-8xl md:text-9xl font-medium tracking-tight mb-6 flex items-center justify-center relative"
    >
      {/* Reserve space with invisible text to prevent layout shifts */}
      <span className="opacity-0 select-none pointer-events-none" aria-hidden="true">{brandName}.</span>
      
      {/* Actual typing overlay */}
      <span className="absolute inset-0 flex items-center justify-center">
        {displayText}
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="w-[3px] h-[0.8em] bg-[#ff4d4d] mx-1"
        />
        <span className="text-zinc-400 dark:text-zinc-600">.</span>
      </span>
    </motion.h1>
  );
}

function WalkthroughSection({ index, title, description, icon, link, linkText, visual, reverse = false }: any) {

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: "easeOut" }}
      className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-16 md:gap-32`}
    >
      <div className="flex-1 space-y-8">
        <div className="flex items-center gap-4">
          <span className="text-sm font-bold tracking-[0.5em] text-zinc-300 dark:text-zinc-700">{index}</span>
          <div className="w-12 h-px bg-zinc-100 dark:bg-zinc-800" />
          <div className="p-3 bg-zinc-50 dark:bg-zinc-900 rounded-2xl">
            {icon}
          </div>
        </div>
        <h3 className="font-playfair text-5xl md:text-7xl font-medium tracking-tight">
          {title}
        </h3>
        <p className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 leading-relaxed font-serif italic">
          {description}
        </p>
        <Link 
          href={link} 
          className="group inline-flex items-center gap-3 font-medium text-lg border-b-2 border-[#ff4d4d] pb-2 transition-all"
        >
          {linkText} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
      <div className="flex-1 w-full max-w-sm md:max-w-none">
        {visual}
      </div>
    </motion.div>
  );
}
