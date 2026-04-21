"use client";

import React from "react";
import { motion } from "framer-motion";

interface MarqueeProps {
  items: string[];
  direction?: "left" | "right";
  speed?: number;
}

export default function InfiniteMarquee({ items, direction = "left", speed = 20 }: MarqueeProps) {
  return (
    <div className="relative flex overflow-x-hidden py-4 select-none">
      <motion.div
        className="flex whitespace-nowrap gap-12"
        animate={{
          x: direction === "left" ? [0, -1000] : [-1000, 0],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {items.map((item, idx) => (
          <span
            key={idx}
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white/10 hover:text-primary/40 transition-colors cursor-default"
          >
            {item}
          </span>
        ))}
        {/* Duplicate for seamless loop */}
        {items.map((item, idx) => (
          <span
            key={`dup-${idx}`}
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white/10 hover:text-primary/40 transition-colors cursor-default"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
