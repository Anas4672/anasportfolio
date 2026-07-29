"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface WalletLoaderProps {
  onComplete: () => void;
}

export default function WalletLoader({ onComplete }: WalletLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const duration = 2000; // 2s speeder animation
    const intervalTime = 25;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => {
        setIsDone(true);
        setTimeout(onComplete, 500); // Trigger page reveal transition
      }, 300);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className="speeder-container select-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Background Fast Light Lines */}
          <div className="longfazers">
            <span />
            <span />
            <span />
            <span />
          </div>

          {/* Speeder Body & Motion Elements */}
          <div className="speeder-loader">
            <span>
              <span />
              <span />
              <span />
              <span />
            </span>
            <div className="speeder-base">
              <span />
              <div className="speeder-face" />
            </div>
          </div>

          {/* Progress & Title Text */}
          <div className="absolute bottom-20 flex flex-col items-center gap-3 text-center z-50">
            <span className="font-display font-bold text-sm tracking-widest text-indigo-500 dark:text-indigo-400 uppercase">
              ANAS.A // INITIALIZING SYSTEM
            </span>

            {/* Linear Progress Bar */}
            <div className="w-48 h-1 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="font-mono text-xs text-slate-400 font-semibold">
              {Math.round(progress)}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
