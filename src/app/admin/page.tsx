"use client";

import { useState, useEffect } from "react";
import { portfolioData } from "@/data/content";
import { motion } from "framer-motion";
import { Save, User, Briefcase, GraduationCap, Award, Phone, LayoutDashboard, Plus, Trash2, GripVertical } from "lucide-react";

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("hero");
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Clone data deep to avoid mutating original
    setData(JSON.parse(JSON.stringify(portfolioData)));
  }, []);

  const handleSave = async () => {
    try {
      setIsSaving(true);
      setMessage("");
      
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: data }),
      });

      if (!res.ok) throw new Error("Failed to save");
      setMessage("✅ Changes saved successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (e: any) {
      setMessage("❌ Error saving data.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleNestedChange = (section: string, field: string, value: string) => {
    setData((prev: any) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleArrayChange = (section: string, index: number, field: string | null, value: any) => {
    setData((prev: any) => {
      const newArray = [...prev[section]];
      if (field) {
        newArray[index] = { ...newArray[index], [field]: value };
      } else {
        // For array of strings
        newArray[index] = value;
      }
      return { ...prev, [section]: newArray };
    });
  };

  const handleAddItem = (section: string, template: any) => {
    setData((prev: any) => ({
      ...prev,
      [section]: [...prev[section], template]
    }));
  };

  const removeItem = (section: string, index: number) => {
    setData((prev: any) => ({
      ...prev,
      [section]: prev[section].filter((_: any, i: number) => i !== index)
    }));
  };

  if (!data) return <div className="p-8 text-white">Loading...</div>;

  const tabs = [
    { id: "hero", label: "Hero Section", icon: <User size={18} /> },
    { id: "contact", label: "Contact Info", icon: <Phone size={18} /> },
    { id: "experience", label: "Work Experience", icon: <Briefcase size={18} /> },
    { id: "education", label: "Education", icon: <GraduationCap size={18} /> },
    { id: "certifications", label: "Certifications", icon: <Award size={18} /> },
    { id: "seo", label: "SEO Settings", icon: <Save size={18} /> },
  ];

  return (
    <div className="flex h-[calc(100vh-65px)] bg-[#0a0a0a] text-gray-200">
      {/* Sidebar */}
      <div className="w-64 bg-[#111] border-r border-white/5 p-4 flex flex-col gap-2">
        <div className="text-xs uppercase tracking-widest text-gray-500 mb-4 px-4 font-bold">Content Manager</div>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
              activeTab === tab.id 
                ? "bg-[var(--color-levitation-purple)]/20 text-[var(--color-levitation-purple)] border border-[var(--color-levitation-purple)]/30" 
                : "text-gray-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {/* Top bar */}
        <div className="h-16 border-b border-white/5 px-8 flex justify-between items-center bg-[#111]">
          <h2 className="text-lg font-bold capitalize flex items-center gap-2">
            <LayoutDashboard size={20} className="text-[var(--color-levitation-purple)]" />
            Editing: {activeTab}
          </h2>
          <div className="flex items-center gap-4">
            {message && <span className="text-sm text-[#25D366]">{message}</span>}
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2 bg-[var(--color-levitation-purple)] text-black px-5 py-2 rounded-lg font-bold hover:bg-[var(--color-levitation-purple)] hover:text-white transition-colors"
            >
              <Save size={18} />
              {isSaving ? "Saving..." : "Publish Changes"}
            </button>
          </div>
        </div>

        {/* Form Area */}
        <div className="flex-1 overflow-y-auto p-8 relative">
          <div className="max-w-3xl mx-auto space-y-6">
            
            {/* HERO SECTION */}
            {activeTab === "hero" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Heading (Name)</label>
                  <input type="text" value={data.hero.heading} onChange={(e) => handleNestedChange('hero', 'heading', e.target.value)}
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg p-3 text-white focus:border-[var(--color-levitation-purple)] outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Subheading (Role)</label>
                  <input type="text" value={data.hero.subheading} onChange={(e) => handleNestedChange('hero', 'subheading', e.target.value)}
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg p-3 text-white focus:border-[var(--color-levitation-purple)] outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Brief Biography</label>
                  <textarea value={data.hero.brief} onChange={(e) => handleNestedChange('hero', 'brief', e.target.value)}
                    className="w-full h-32 bg-[#1a1a1a] border border-white/10 rounded-lg p-3 text-white focus:border-[var(--color-levitation-purple)] outline-none transition-colors resize-y" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">CTA Button 1</label>
                    <input type="text" value={data.hero.cta1} onChange={(e) => handleNestedChange('hero', 'cta1', e.target.value)}
                      className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg p-3 text-white outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">CTA Button 2</label>
                    <input type="text" value={data.hero.cta2} onChange={(e) => handleNestedChange('hero', 'cta2', e.target.value)}
                      className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg p-3 text-white outline-none" />
                  </div>
                </div>
              </motion.div>
            )}

            {/* CONTACT SECTION */}
            {activeTab === "contact" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="grid grid-cols-2 gap-6 mt-6">
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm text-gray-400 mb-2">Email Address</label>
                    <input type="email" value={data.contact.email} onChange={(e) => handleNestedChange('contact', 'email', e.target.value)}
                      className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg p-3 text-white outline-none" />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm text-gray-400 mb-2">Phone Number</label>
                    <input type="text" value={data.contact.phone} onChange={(e) => handleNestedChange('contact', 'phone', e.target.value)}
                      className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg p-3 text-white outline-none" />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm text-gray-400 mb-2">WhatsApp (Format: 9190...)</label>
                    <input type="text" value={data.contact.whatsapp} onChange={(e) => handleNestedChange('contact', 'whatsapp', e.target.value)}
                      className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg p-3 text-white outline-none" />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm text-gray-400 mb-2">Location</label>
                    <input type="text" value={data.contact.location} onChange={(e) => handleNestedChange('contact', 'location', e.target.value)}
                      className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg p-3 text-white outline-none" />
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <h3 className="text-[#25D366] font-bold text-sm tracking-widest uppercase mb-4">Social Media Links</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="col-span-2 md:col-span-1">
                      <label className="block text-sm text-gray-400 mb-2">LinkedIn URL</label>
                      <input type="text" value={data.contact.linkedin} onChange={(e) => handleNestedChange('contact', 'linkedin', e.target.value)}
                        className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg p-3 text-white outline-none" />
                    </div>
                    <div className="col-span-2 md:col-span-1">
                      <label className="block text-sm text-gray-400 mb-2">Instagram URL</label>
                      <input type="text" value={data.contact.instagram || ''} onChange={(e) => handleNestedChange('contact', 'instagram', e.target.value)}
                        className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg p-3 text-white outline-none" />
                    </div>
                    <div className="col-span-2 md:col-span-1">
                      <label className="block text-sm text-gray-400 mb-2">Twitter/X URL</label>
                      <input type="text" value={data.contact.twitter || ''} onChange={(e) => handleNestedChange('contact', 'twitter', e.target.value)}
                        className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg p-3 text-white outline-none" />
                    </div>
                    <div className="col-span-2 md:col-span-1">
                      <label className="block text-sm text-gray-400 mb-2">GitHub URL</label>
                      <input type="text" value={data.contact.github || ''} onChange={(e) => handleNestedChange('contact', 'github', e.target.value)}
                        className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg p-3 text-white outline-none" />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* WORK EXPERIENCE */}
            {activeTab === "experience" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                {data.experience.map((exp: any, idx: number) => (
                  <div key={idx} className="bg-[#1a1a1a] border border-white/10 rounded-xl p-6 relative group">
                    <button onClick={() => removeItem("experience", idx)} className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition-colors">
                      <Trash2 size={18} />
                    </button>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-xs text-gray-400 mb-1">Company</label>
                        <input type="text" value={exp.company} onChange={(e) => handleArrayChange('experience', idx, 'company', e.target.value)}
                          className="w-full bg-black/50 border border-white/10 rounded p-2 text-sm text-white outline-none focus:border-[var(--color-levitation-purple)]" />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-400 mb-1">Job Title</label>
                        <input type="text" value={exp.title} onChange={(e) => handleArrayChange('experience', idx, 'title', e.target.value)}
                          className="w-full bg-black/50 border border-white/10 rounded p-2 text-sm text-white outline-none focus:border-[var(--color-levitation-purple)]" />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-xs text-gray-400 mb-1">Date Range</label>
                        <input type="text" value={exp.dateRange} onChange={(e) => handleArrayChange('experience', idx, 'dateRange', e.target.value)}
                          className="w-full bg-black/50 border border-white/10 rounded p-2 text-sm text-white outline-none focus:border-[var(--color-levitation-purple)]" />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-xs text-gray-400 mb-1">Achievements (JSON Array format)</label>
                        <textarea value={JSON.stringify(exp.achievements)} onChange={(e) => {
                          try { handleArrayChange('experience', idx, 'achievements', JSON.parse(e.target.value)) } catch(err){}
                        }}
                          className="w-full h-20 bg-black/50 border border-white/10 rounded p-2 text-sm text-white outline-none font-mono focus:border-[var(--color-levitation-purple)] resize-y" />
                        <p className="text-[10px] text-gray-500 mt-1">Must be typed as strict JSON: ["Built highly scalable tools", "Led team of 50"]</p>
                      </div>
                    </div>
                  </div>
                ))}
                <button onClick={() => handleAddItem("experience", { id: Date.now(), company: "New Company", title: "Job Title", dateRange: "2023 - 2024", achievements: ["New bullet point"] })}
                  className="w-full py-4 border-2 border-dashed border-white/10 rounded-xl text-gray-400 hover:text-[var(--color-levitation-purple)] hover:border-[var(--color-levitation-purple)]/50 transition-colors flex justify-center items-center gap-2">
                  <Plus size={18} /> Add Role
                </button>
              </motion.div>
            )}

            {/* EDUCATION */}
            {activeTab === "education" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                {data.education.map((edu: any, idx: number) => (
                  <div key={idx} className="bg-[#1a1a1a] border border-white/10 rounded-xl p-6 relative group flex gap-4 items-center">
                    <div className="flex-1">
                      <label className="block text-xs text-gray-400 mb-1">Degree / Course</label>
                      <input type="text" value={edu.degree} onChange={(e) => handleArrayChange('education', idx, 'degree', e.target.value)}
                        className="w-full bg-black/50 border border-white/10 rounded p-2 text-sm text-white outline-none focus:border-[var(--color-levitation-purple)]" />
                    </div>
                    <div className="flex-1">
                      <label className="block text-xs text-gray-400 mb-1">Institution</label>
                      <input type="text" value={edu.institution} onChange={(e) => handleArrayChange('education', idx, 'institution', e.target.value)}
                        className="w-full bg-black/50 border border-white/10 rounded p-2 text-sm text-white outline-none focus:border-[var(--color-levitation-purple)]" />
                    </div>
                    <button onClick={() => removeItem("education", idx)} className="mt-5 text-gray-500 hover:text-red-500 transition-colors shrink-0">
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
                <button onClick={() => handleAddItem("education", { id: Date.now(), degree: "New Degree", institution: "University Name" })}
                  className="w-full py-4 border-2 border-dashed border-white/10 rounded-xl text-gray-400 hover:text-[var(--color-levitation-purple)] hover:border-[var(--color-levitation-purple)]/50 transition-colors flex justify-center items-center gap-2">
                  <Plus size={18} /> Add Education
                </button>
              </motion.div>
            )}

            {/* CERTIFICATIONS */}
            {activeTab === "certifications" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                {data.certifications.map((cert: string, idx: number) => (
                  <div key={idx} className="flex gap-4 items-center">
                    <input type="text" value={cert} onChange={(e) => handleArrayChange('certifications', idx, null, e.target.value)}
                      className="flex-1 bg-[#1a1a1a] border border-white/10 rounded p-3 text-sm text-white outline-none focus:border-[var(--color-levitation-purple)]" />
                    <button onClick={() => removeItem("certifications", idx)} className="text-gray-500 hover:text-red-500 transition-colors shrink-0 p-2">
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
                <button onClick={() => handleAddItem("certifications", "New Certification Name Here")}
                  className="w-full py-4 mt-4 border-2 border-dashed border-white/10 rounded-xl text-gray-400 hover:text-[var(--color-levitation-purple)] hover:border-[var(--color-levitation-purple)]/50 transition-colors flex justify-center items-center gap-2">
                  <Plus size={18} /> Add Certification
                </button>
              </motion.div>
            )}

            {/* SEO SETTINGS */}
            {activeTab === "seo" && data.seo && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Meta Title</label>
                  <input type="text" value={data.seo.title} onChange={(e) => handleNestedChange('seo', 'title', e.target.value)}
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg p-3 text-white focus:border-[var(--color-levitation-purple)] outline-none transition-colors" />
                  <p className="text-xs text-gray-500 mt-1">Shown in browser tabs and search engine results.</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Meta Keywords (Comma separated)</label>
                  <input type="text" value={data.seo.keywords} onChange={(e) => handleNestedChange('seo', 'keywords', e.target.value)}
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg p-3 text-white focus:border-[var(--color-levitation-purple)] outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Meta Description</label>
                  <textarea value={data.seo.description} onChange={(e) => handleNestedChange('seo', 'description', e.target.value)}
                    className="w-full h-32 bg-[#1a1a1a] border border-white/10 rounded-lg p-3 text-white focus:border-[var(--color-levitation-purple)] outline-none transition-colors resize-y" />
                  <p className="text-xs text-gray-500 mt-1">Recommended length is 150-160 characters.</p>
                </div>
              </motion.div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
