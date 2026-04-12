"use client";

import { motion } from "framer-motion";
import { portfolioData } from "../data/content";
import SectionHeader from "./SectionHeader";
import { GraduationCap, Award } from "lucide-react";

export default function Education() {
  const { education, certifications } = portfolioData;

  return (
    <section id="education" className="py-24 px-6 md:px-12 max-w-6xl mx-auto relative z-10">
      <SectionHeader title="Education & Certifications" subtitle="Academic foundations and continuous knowledge acquisition." />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Education */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="text-[var(--color-levitation-purple)] w-6 h-6" />
            <h3 className="text-2xl font-bold text-white font-[family-name:var(--font-oswald)] tracking-wide">Academics</h3>
          </div>
          
          <div className="space-y-6">
            {education.map((edu, idx) => (
              <motion.div 
                key={edu.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="p-6 rounded-xl bg-gray-900/40 border border-gray-800/60 hover:border-[var(--color-levitation-purple)]/50 transition-colors"
              >
                <h4 className="text-xl font-bold text-gray-200">{edu.degree}</h4>
                <p className="text-[var(--color-levitation-purple)] mt-1">{edu.institution}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <Award className="text-[var(--color-levitation-purple)] w-6 h-6" />
            <h3 className="text-2xl font-bold text-white font-[family-name:var(--font-oswald)] tracking-wide">Certifications</h3>
          </div>

          <div className="space-y-4">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="flex items-center p-4 rounded-xl bg-gray-900/40 border border-gray-800/60 hover:bg-gray-800/50 transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-[var(--color-levitation-purple)] mr-4 shadow-[0_0_8px_var(--color-levitation-purple)]" />
                <span className="text-gray-300 font-medium">{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
