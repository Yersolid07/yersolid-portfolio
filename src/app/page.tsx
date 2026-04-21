import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Lab from "@/components/Lab";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      
      <Reveal width="100%">
        <Experience />
      </Reveal>
      
      <Reveal width="100%">
        <Projects />
      </Reveal>
      
      <Reveal width="100%">
        <Lab />
      </Reveal>
      
      <Reveal width="100%">
        <Skills />
      </Reveal>

      <Reveal width="100%">
        <Contact />
      </Reveal>
      
      <Footer />
    </main>
  );
}
