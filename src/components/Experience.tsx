"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    company: "Wawi Kadio",
    role: "Full-Stack Developer",
    period: "May 2024 - Present",
    location: "Manado, Indonesia",
    description: "Developing scalable web applications and optimizing database architectures.",
    tags: ["Next.js", "Supabase", "Tailwind"],
  },
  {
    company: "UPK-Kr. FT. Unsrat",
    role: "Database Administrator",
    period: "Jan 2024 - Dec 2024",
    location: "Manado, Indonesia",
    description: "Managed institutional databases and ensured data integrity and security.",
    tags: ["PostgreSQL", "Administration"],
  },
];

export default function Experience() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="experience" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col mb-20">
          <span className="section-label">Trajectory</span>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
            CAREER <span className="text-gradient">JOURNEY</span>
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Animated Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2 hidden md:block" />
          <motion.div 
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-primary -translate-x-1/2 origin-top hidden md:block"
            style={{ scaleY }}
          />

          <div className="flex flex-col gap-16 md:gap-32">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-0 md:left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-background border-4 border-primary z-10 hidden md:block" />

                <div className={`w-full md:w-1/2 ${idx % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div className="glass p-8 rounded-[2.5rem] border-white/5 hover:border-primary/20 transition-all group">
                    <div className={`flex items-center gap-2 mb-4 text-primary text-xs font-black uppercase tracking-widest ${idx % 2 === 0 ? "md:justify-end" : "md:justify-start"}`}>
                      <Calendar size={14} />
                      {exp.period}
                    </div>
                    
                    <h3 className="text-3xl font-black mb-2 group-hover:text-primary transition-colors">{exp.company}</h3>
                    <p className="text-xl font-bold text-white/80 mb-4">{exp.role}</p>
                    
                    <div className={`flex items-center gap-2 text-muted-foreground text-sm mb-6 ${idx % 2 === 0 ? "md:justify-end" : "md:justify-start"}`}>
                      <MapPin size={14} />
                      {exp.location}
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed mb-8">
                      {exp.description}
                    </p>
                    
                    <div className={`flex flex-wrap gap-2 ${idx % 2 === 0 ? "md:justify-end" : "md:justify-start"}`}>
                      {exp.tags.map(tag => (
                        <span key={tag} className="px-4 py-1.5 rounded-full glass-dark text-[10px] font-black uppercase tracking-widest border-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
