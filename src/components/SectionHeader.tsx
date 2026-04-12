"use client";

import { motion } from "framer-motion";

export default function SectionHeader({ 
  title, 
  subtitle 
}: { 
  title: string; 
  subtitle?: string; 
}) {
  return (
    <div className="mb-16 md:mb-24">
      <motion.div
        initial={{ opacity: 0, width: 0 }}
        whileInView={{ opacity: 1, width: "40px" }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="h-1 bg-[var(--color-levitation-purple)] mb-6 w-10 rounded-full"
      />
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-oswald)] uppercase text-white tracking-wider"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-400 mt-4 max-w-2xl text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
