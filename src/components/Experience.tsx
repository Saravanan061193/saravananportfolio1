"use client";

import { motion } from "framer-motion";
import { portfolioData } from "../data/content";
import SectionHeader from "./SectionHeader";

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-24 px-6 md:px-12 max-w-6xl mx-auto relative relative z-10">
      <SectionHeader title="Professional Experience" subtitle="A track record of driving results and scaling operations." />

      <div className="relative border-l border-gray-800 ml-4 md:ml-0">
        {experience.map((exp, index) => (
          <motion.div 
            key={exp.id}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
            className="mb-16 relative pl-8 md:pl-12 group"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-gray-600 group-hover:bg-[var(--color-levitation-purple)] group-hover:shadow-[0_0_10px_var(--color-levitation-purple)] transition-all duration-300 ring-4 ring-black" />
            
            <div className="bg-gray-900/40 border border-gray-800/60 p-8 rounded-2xl backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(139,92,246,0.1)] hover:border-[var(--color-levitation-purple)]/30 group-hover:bg-gray-900/80">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6 gap-2">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-[var(--color-levitation-purple)] transition-colors">{exp.title}</h3>
                  <h4 className="text-lg text-gray-400 font-[family-name:var(--font-oswald)] tracking-wide">{exp.company}</h4>
                </div>
                <div className="inline-block px-3 py-1 rounded bg-gray-800 text-xs font-semibold tracking-wider text-gray-300">
                  {exp.dateRange}
                </div>
              </div>
              
              <ul className="space-y-3">
                {exp.achievements.map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + (i * 0.1) }}
                    className="flex items-start text-gray-400 leading-relaxed"
                  >
                    <span className="text-[var(--color-levitation-purple)] mr-3 mt-1.5 opacity-70 group-hover:opacity-100">✧</span>
                    <span className="group-hover:text-gray-300 transition-colors">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
