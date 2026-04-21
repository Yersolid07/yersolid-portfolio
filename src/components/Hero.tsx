"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronRight, Terminal as Github, User as Linkedin, Mail, Sparkles } from "lucide-react";
import Magnetic from "./Magnetic";

export default function Hero() {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-10"
          >
            <Sparkles size={14} className="animate-pulse" />
            Empowering Intelligence through Code
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-[10rem] font-black tracking-tighter mb-8 leading-[0.85]"
          >
            YERMIA <br /> <span className="text-gradient">TURANGAN</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl text-xl md:text-2xl text-muted-foreground/80 mb-12 font-medium leading-tight"
          >
            Informatics Engineer specialized in building <span className="text-white">Full-Stack Ecosystems</span> and <span className="text-white">Deep Learning</span> solutions that redefine interaction.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap justify-center gap-6"
          >
            <Magnetic>
              <a
                href="#projects"
                className="group flex items-center gap-3 px-10 py-5 rounded-full bg-white text-black font-black hover:scale-105 transition-all"
              >
                EXPLORE WORK
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </Magnetic>
            
            <div className="flex items-center gap-4">
              <Magnetic>
                <SocialLink href="https://github.com/Yersolid07" icon={<Github size={24} />} />
              </Magnetic>
              <Magnetic>
                <SocialLink href="https://www.linkedin.com/in/yermia-turangan" icon={<Linkedin size={24} />} />
              </Magnetic>
              <Magnetic>
                <SocialLink href="mailto:jeremiaturangan@gmail.com" icon={<Mail size={24} />} />
              </Magnetic>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Modern Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#3b0764,transparent_50%)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -z-10 animate-pulse" />
    </section>
  );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="p-5 rounded-full glass hover:bg-white/10 text-foreground transition-all flex items-center justify-center border-white/10"
    >
      {icon}
    </a>
  );
}
