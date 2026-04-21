"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Braces, Terminal, Database, Server, Cpu } from "lucide-react";
import InfiniteMarquee from "./InfiniteMarquee";

const categories = [
  {
    title: "Intelligence",
    icon: <Cpu className="text-primary" />,
    skills: ["Python", "Machine Learning", "TensorFlow", "Deep Learning", "CNN"],
    className: "md:col-span-2",
  },
  {
    title: "Backend",
    icon: <Server className="text-cyan-400" />,
    skills: ["Node.js", "Express", "Flask", "PostgreSQL", "Supabase"],
    className: "md:col-span-1",
  },
  {
    title: "Frontend",
    icon: <Braces className="text-emerald-400" />,
    skills: ["Next.js", "React", "TypeScript", "Tailwind", "Framer Motion"],
    className: "md:col-span-1",
  },
  {
    title: "DevOps",
    icon: <Terminal className="text-amber-400" />,
    skills: ["Docker", "Linux", "Git", "GitHub Actions", "Vercel"],
    className: "md:col-span-1",
  },
  {
    title: "Mobile",
    icon: <Code2 className="text-rose-400" />,
    skills: ["Flutter", "Dart", "Firebase"],
    className: "md:col-span-2",
  },
];

const allSkills = [
  "PYTHON", "MACHINE LEARNING", "TENSORFLOW", "NEXT.JS", "REACT", "TYPESCRIPT", 
  "FLUTTER", "DART", "DOCKER", "NODE.JS", "POSTGRESQL", "CNN", "DEEP LEARNING"
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 mb-20">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="section-label">Expertise</span>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
            MY <span className="text-gradient">STACK</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`glass p-8 rounded-[2rem] hover:border-primary/30 transition-all group ${cat.className}`}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-2xl glass-dark group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <h3 className="text-2xl font-bold">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-xl glass-dark text-xs font-bold tracking-wider text-muted-foreground hover:text-white transition-colors border-white/5"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-20 opacity-40">
        <InfiniteMarquee items={allSkills} speed={30} />
        <InfiniteMarquee items={allSkills} direction="right" speed={40} />
      </div>
    </section>
  );
}
