"use client";

import React from "react";
import { motion } from "framer-motion";
import { Send, ArrowUpRight, Terminal as Github, Mail, User } from "lucide-react";
import Magnetic from "./Magnetic";

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-primary/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-20">
          <span className="section-label">Contact</span>
          <h2 className="text-6xl md:text-9xl font-black tracking-tighter mb-10 leading-none">
            READY TO <br /> <span className="text-gradient">COLLABORATE?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-8">
            <h3 className="text-3xl font-bold">Let's build something <br /> extraordinary together.</h3>
            <p className="text-muted-foreground text-lg max-w-md">
              Whether you have a question about my projects or just want to say hi, my inbox is always open.
            </p>
            
            <div className="flex flex-col gap-4 mt-4">
              <ContactItem 
                icon={<Mail size={20} />} 
                label="Email" 
                value="jeremiaturangan@gmail.com" 
                href="mailto:jeremiaturangan@gmail.com" 
              />
              <ContactItem 
                icon={<User size={20} />} 
                label="LinkedIn" 
                value="yermia-turangan" 
                href="https://www.linkedin.com/in/yermia-turangan" 
              />
              <ContactItem 
                icon={<Github size={20} />} 
                label="GitHub" 
                value="Yersolid07" 
                href="https://github.com/Yersolid07" 
              />
            </div>
          </div>

          <div className="glass p-8 md:p-12 rounded-[3rem] border-white/5">
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputGroup label="Name" placeholder="John Doe" />
                <InputGroup label="Email" placeholder="john@example.com" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-2">Message</label>
                <textarea 
                  rows={4} 
                  placeholder="Tell me about your project..."
                  className="w-full glass-dark rounded-2xl p-4 border-white/5 focus:border-primary/50 outline-none transition-all resize-none"
                />
              </div>
              <Magnetic>
                <button className="w-full py-5 rounded-2xl bg-primary text-white font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all">
                  Send Message
                  <Send size={18} />
                </button>
              </Magnetic>
            </form>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -z-10" />
    </section>
  );
}

function ContactItem({ icon, label, value, href }: { icon: any, label: string, value: string, href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 p-4 glass rounded-2xl border-white/5 hover:border-primary/30 transition-all">
      <div className="p-3 rounded-xl glass-dark group-hover:bg-primary group-hover:text-white transition-all">
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
        <span className="font-bold">{value}</span>
      </div>
      <ArrowUpRight size={18} className="ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
    </a>
  );
}

function InputGroup({ label, placeholder }: { label: string, placeholder: string }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-2">{label}</label>
      <input 
        type="text" 
        placeholder={placeholder}
        className="w-full glass-dark rounded-2xl p-4 border-white/5 focus:border-primary/50 outline-none transition-all"
      />
    </div>
  );
}
