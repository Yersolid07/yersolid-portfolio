"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink, Terminal, Cpu, Database, Layout } from "lucide-react";

const projects = [
  {
    title: "Fitguard",
    category: "Machine Learning",
    image: "/images/fitguard.png",
    description: "Deep learning models for health forecasts & recommendations.",
    icon: <Cpu className="text-primary" />,
    className: "md:col-span-2 md:row-span-2",
    tags: ["TensorFlow", "Deep Learning"],
  },
  {
    title: "ColorizerJo",
    category: "Computer Vision",
    image: "/images/colorizerjo.png",
    description: "AI-powered B&W image colorization web app.",
    icon: <Layout className="text-cyan-400" />,
    className: "md:col-span-2",
    tags: ["Python", "Flask"],
  },
  {
    title: "Bapancing",
    category: "Lead Mobile Dev",
    image: "/images/bapancing.png",
    description: "Feature-rich fishing community platform.",
    icon: <Database className="text-emerald-400" />,
    className: "md:col-span-1",
    tags: ["Flutter", "Dart"],
  },
  {
    title: "PicDetect",
    category: "DevOps / CV",
    image: "/images/picdetect.png",
    description: "Scalable object recognition system.",
    icon: <Terminal className="text-amber-400" />,
    className: "md:col-span-1",
    tags: ["CNN", "Node.js"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-none">
              SELECTED <span className="text-gradient">WORKS</span>
            </h2>
            <p className="text-muted-foreground text-lg italic font-medium">
              "Crafting digital excellence through the lens of artificial intelligence."
            </p>
          </div>
        </div>

        <div className="bento-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative glass rounded-[2.5rem] overflow-hidden hover:border-primary/40 transition-all duration-500 flex flex-col ${project.className}`}
            >
              <div className="relative h-full min-h-[300px] w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[0.5] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 pt-20 bg-gradient-to-t from-background via-background/90 to-transparent">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg glass-dark">
                    {project.icon}
                  </div>
                  <span className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">
                    {project.category}
                  </span>
                </div>
                
                <h3 className="text-3xl font-bold mb-3 tracking-tight group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 line-clamp-2 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full glass-dark border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <motion.a
                    href="#"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 rounded-full bg-white text-black hover:bg-primary hover:text-white transition-colors"
                  >
                    <ExternalLink size={18} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
