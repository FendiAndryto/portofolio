import { ArchitecturalVoidTunnel } from "@/components/canvas/ArchitecturalVoidTunnel";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Journey } from "@/components/sections/Journey";
import { Projects } from "@/components/sections/Projects";
import { Products } from "@/components/sections/Products";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/shared/Navbar";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#05070a] text-slate-100 bg-void-grid">
      {/* Continuous 3D Architectural WebGL Canvas */}
      <ArchitecturalVoidTunnel />

      {/* Navigation Bar */}
      <Navbar />

      {/* Content Waypoint Sections */}
      <div className="relative z-10 flex flex-col gap-12 md:gap-20">
        <Hero />
        <About />
        <Journey />
        <Projects />
        <Products />
        <Skills />
        <Contact />
      </div>

      <Footer />
    </main>
  );
}
