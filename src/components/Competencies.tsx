"use client";

import { motion } from "framer-motion";
import { portfolioData } from "../data/content";
import SectionHeader from "./SectionHeader";
import { CheckCircle2, TrendingUp, Settings } from "lucide-react";

export default function Competencies() {
  const { competencies } = portfolioData;

  const categories = [
    {
      title: "Project Management",
      icon: <CheckCircle2 className="w-8 h-8 text-[var(--color-levitation-purple)]" />,
      items: competencies.projectManagement,
      delay: 0.1
    },
    {
      title: "Business Development",
      icon: <TrendingUp className="w-8 h-8 text-[var(--color-levitation-purple)]" />,
      items: competencies.businessDevelopment,
      delay: 0.3
    },
    {
      title: "Technical & Operations",
      icon: <Settings className="w-8 h-8 text-white" />,
      items: competencies.technicalAndOperations,
      delay: 0.5
    }
  ];

  return (
    <section id="competencies" className="py-24 px-6 md:px-12 max-w-6xl mx-auto relative z-10 bg-black/50">
      <SectionHeader title="Core Competencies" subtitle="Interdisciplinary expertise designed to elevate organizations." />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {categories.map((cat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: cat.delay }}
            className="group p-8 rounded-2xl bg-gradient-to-b from-gray-900/80 to-gray-900/20 border border-gray-800/50 hover:border-[var(--color-levitation-purple)]/50 transition-all duration-500 hover:-translate-y-3"
          >
            <div className="w-16 h-16 rounded-xl bg-gray-800/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              {cat.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-6 font-[family-name:var(--font-oswald)] tracking-wide">{cat.title}</h3>
            
            <ul className="space-y-4">
              {cat.items.map((item, i) => (
                <li key={i} className="flex items-center text-gray-400 group-hover:text-gray-300 transition-colors">
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-levitation-purple)]/50 mr-3 group-hover:bg-[var(--color-levitation-purple)] transition-colors" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
