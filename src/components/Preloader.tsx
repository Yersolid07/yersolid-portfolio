"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal } from "lucide-react";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center gap-8"
        >
          <div className="relative">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [1, 0.5, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-24 h-24 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary"
            >
              <Terminal size={48} />
            </motion.div>
          </div>

          <div className="w-64 h-1 bg-white/5 rounded-full overflow-hidden relative">
            <motion.div
              className="absolute left-0 top-0 bottom-0 bg-primary"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex flex-col items-center gap-1">
            <span className="text-xs font-black uppercase tracking-[0.4em] text-primary">Initializing Systems</span>
            <span className="text-[10px] font-mono text-muted-foreground uppercase">{progress}% Loaded</span>
          </div>
          
          <div className="absolute bottom-10 left-10 flex flex-col gap-2 font-mono text-[10px] text-white/20">
            <span>&gt; SYSTEM_BOOT_SEQUENCE: OK</span>
            <span>&gt; LOADING_ML_MODELS: OK</span>
            <span>&gt; ESTABLISHING_NEURAL_LINK: OK</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
