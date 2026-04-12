import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Competencies from "@/components/Competencies";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-black min-h-screen text-gray-200 overflow-x-hidden selection:bg-[var(--color-levitation-purple)] selection:text-black">
      <Navbar />
      <Hero />
      <Experience />
      <Competencies />
      <Education />
      <Contact />
      
      {/* Footer */}
      <footer className="border-t border-gray-900 py-8 text-center text-gray-600 text-sm mt-auto relative z-10 bg-black">
        <p>© {new Date().getFullYear()} Saravanan L. Developed with Next.js.</p>
        <p className="mt-2 text-xs opacity-50 uppercase tracking-widest">Antigravity Theme</p>
      </footer>
    </main>
  );
}
