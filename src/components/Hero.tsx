"use client";

import { motion } from "framer-motion";
import { portfolioData } from "../data/content";
import { ArrowDown, Briefcase, Mail } from "lucide-react";

export default function Hero() {
  const { hero } = portfolioData;

  const scrollTo = (id: string) => {
    const element = document.querySelector(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden px-6 pt-20">
      {/* Background glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--color-levitation-purple)]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--color-levitation-purple)]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="inline-block mb-4 px-4 py-1.5 rounded-full border border-gray-800 bg-gray-900/50 backdrop-blur-sm text-sm text-[var(--color-levitation-purple)]"
        >
          {hero.subheading.split(" | ")[0]} Available for new opportunities
        </motion.div>

        <motion.h1 
          className="text-6xl md:text-8xl font-bold font-[family-name:var(--font-oswald)] tracking-tight text-white mb-6 uppercase"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        >
          {hero.heading}
        </motion.h1>

        <motion.h2
          className="text-xl md:text-2xl font-medium text-gray-300 mb-8 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
        >
          {hero.subheading}
        </motion.h2>

        <motion.p
          className="text-base md:text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          {hero.brief}
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <button 
            onClick={() => scrollTo("#experience")}
            className="group relative px-8 py-4 bg-white text-black font-semibold rounded-lg overflow-hidden flex items-center gap-3 transition-transform hover:-translate-y-1 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-levitation-purple)] to-[var(--color-levitation-purple)] opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <Briefcase size={20} className="group-hover:text-[var(--color-levitation-purple)] transition-colors" />
            {hero.cta1}
          </button>
          
          <button 
            onClick={() => scrollTo("#contact")}
            className="group px-8 py-4 bg-transparent text-white border border-gray-700 font-semibold rounded-lg flex items-center gap-3 transition-all hover:bg-gray-800 hover:-translate-y-1 hover:border-gray-500"
          >
            <Mail size={20} className="group-hover:text-[var(--color-levitation-purple)] transition-colors" />
            {hero.cta2}
          </button>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer text-gray-500 hover:text-white transition-colors"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        onClick={() => scrollTo("#experience")}
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ArrowDown size={16} />
      </motion.div>
    </section>
  );
}
