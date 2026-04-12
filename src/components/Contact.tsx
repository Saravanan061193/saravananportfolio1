"use client";

import { motion } from "framer-motion";
import { portfolioData } from "../data/content";
import SectionHeader from "./SectionHeader";
import { Mail, Phone, MapPin, Link } from "lucide-react";

export default function Contact() {
  const { contact } = portfolioData;

  return (
    <section id="contact" className="py-24 px-6 md:px-12 max-w-6xl mx-auto relative z-10 mb-20">
      <SectionHeader title="Get In Touch" subtitle="Let's build something elevated." />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-8"
        >
          <p className="text-gray-400 text-lg leading-relaxed max-w-md">
            Interested in scaling your operations, implementing new ERP solutions, or discussing an exciting project? I'm always open to talking about new opportunities.
          </p>

          <div className="space-y-6 mt-8">
            <a href={`mailto:${contact.email}`} className="flex items-center group">
              <div className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center mr-6 border border-gray-800 group-hover:border-[var(--color-levitation-purple)] transition-colors">
                <Mail className="text-gray-400 group-hover:text-[var(--color-levitation-purple)] transition-colors" size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-widest mb-1">Email</p>
                <p className="text-white text-lg font-medium group-hover:text-[var(--color-levitation-purple)] transition-colors">{contact.email}</p>
              </div>
            </a>

            <a href={`tel:${contact.phone}`} className="flex items-center group">
              <div className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center mr-6 border border-gray-800 group-hover:border-[var(--color-levitation-purple)] transition-colors">
                <Phone className="text-gray-400 group-hover:text-[var(--color-levitation-purple)] transition-colors" size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-widest mb-1">Phone</p>
                <p className="text-white text-lg font-medium group-hover:text-[var(--color-levitation-purple)] transition-colors">{contact.phone}</p>
              </div>
            </a>

            <div className="flex items-center group">
              <div className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center mr-6 border border-gray-800 group-hover:border-white transition-colors">
                <MapPin className="text-gray-400 group-hover:text-white transition-colors" size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-widest mb-1">Location</p>
                <p className="text-white text-lg font-medium">{contact.location}</p>
              </div>
            </div>
            
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center group">
              <div className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center mr-6 border border-gray-800 group-hover:border-[#0077b5] transition-colors">
                <Link className="text-gray-400 group-hover:text-[#0077b5] transition-colors" size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-widest mb-1">LinkedIn</p>
                <p className="text-white text-lg font-medium group-hover:text-[#0077b5] transition-colors">Saravanan L</p>
              </div>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <form className="p-8 rounded-2xl bg-gray-900/40 border border-gray-800/80 backdrop-blur-sm space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">Name</label>
              <input type="text" id="name" className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-levitation-purple)] focus:ring-1 focus:ring-[var(--color-levitation-purple)] transition-all" placeholder="John Doe" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">Email</label>
              <input type="email" id="email" className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-levitation-purple)] focus:ring-1 focus:ring-[var(--color-levitation-purple)] transition-all" placeholder="john@example.com" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">Message</label>
              <textarea id="message" rows={4} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-levitation-purple)] focus:ring-1 focus:ring-[var(--color-levitation-purple)] transition-all resize-none" placeholder="How can we elevate together?"></textarea>
            </div>
            <button type="button" className="w-full py-4 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors flex justify-center items-center gap-2 group">
              Send Message
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                →
              </motion.span>
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
