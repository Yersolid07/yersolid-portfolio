"use client";

import React from "react";
import { Terminal, Terminal as Github, User as Linkedin, Mail, Heart } from "lucide-react";
import Magnetic from "./Magnetic";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-20 border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2 font-black text-2xl tracking-tighter">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white">
                <Terminal size={22} />
              </div>
              YT.
            </div>
            <p className="text-muted-foreground text-sm max-w-xs text-center md:text-left">
              Building digital excellence through artificial intelligence and modern web engineering.
            </p>
          </div>

          <div className="flex gap-6">
            <Magnetic>
              <SocialIcon href="https://github.com/Yersolid07" icon={<Github size={20} />} />
            </Magnetic>
            <Magnetic>
              <SocialIcon href="https://www.linkedin.com/in/yermia-turangan" icon={<Linkedin size={20} />} />
            </Magnetic>
            <Magnetic>
              <SocialIcon href="mailto:jeremiaturangan@gmail.com" icon={<Mail size={20} />} />
            </Magnetic>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-bold uppercase tracking-widest text-muted-foreground">
          <p>© {currentYear} Yermia Turangan. All rights reserved.</p>
          <div className="flex items-center gap-1">
            MADE WITH <Heart size={12} className="text-primary fill-primary animate-pulse" /> IN MANADO
          </div>
        </div>
      </div>
      
      {/* Decorative text background */}
      <div className="absolute -bottom-10 -right-10 text-[15rem] font-black text-white/5 pointer-events-none select-none tracking-tighter">
        YT
      </div>
    </footer>
  );
}

function SocialIcon({ href, icon }: { href: string; icon: any }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-12 h-12 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-white hover:bg-primary transition-all border-white/5"
    >
      {icon}
    </a>
  );
}
