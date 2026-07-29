"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function BackgroundGlow() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 opacity-40 dark:opacity-60 transition-opacity duration-1000">
        {/* Glow Sphere 1 - Sage Green */}
        <motion.div
          className="absolute w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full bg-gradient-to-tr from-[#789c84]/35 to-[#587b64]/35 blur-[80px] md:blur-[120px]"
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -100, 50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ top: "10%", left: "5%" }}
        />

        {/* Glow Sphere 2 - Cream Ivory / Warm Gold Accent */}
        <motion.div
          className="absolute w-[350px] md:w-[500px] h-[350px] md:h-[500px] rounded-full bg-gradient-to-tr from-[#f5f5f0]/50 to-[#6e937b]/25 blur-[80px] md:blur-[100px]"
          animate={{
            x: [0, -60, 60, 0],
            y: [0, 80, -60, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          style={{ top: "40%", right: "10%" }}
        />

        {/* Glow Sphere 3 - Deep Muted Sage */}
        <motion.div
          className="absolute w-[300px] md:w-[450px] h-[300px] md:h-[450px] rounded-full bg-gradient-to-tr from-[#4a6d56]/25 to-[#789c84]/25 blur-[60px] md:blur-[100px]"
          animate={{
            x: [0, 40, -50, 0],
            y: [0, 60, -80, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4,
          }}
          style={{ bottom: "15%", left: "20%" }}
        />
      </div>

      {/* Grid Pattern overlay for tech feel */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
    </div>
  );
}
