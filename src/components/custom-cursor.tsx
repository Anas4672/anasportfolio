"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  // Motion values for exact cursor coordinates
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth spring physics for trail effect
  const springConfig = { damping: 40, stiffness: 400, mass: 0.4 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if the device has a coarse pointer (mobile/tablet touchscreen) or screen is small
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
    if (isTouchDevice) {
      return; // Do not initialize custom cursor listeners
    }

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        cursorX.set(e.touches[0].clientX);
        cursorY.set(e.touches[0].clientY);
        if (!visible) setVisible(true);
      }
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    // Setup magnetic hover listeners on buttons, links, etc.
    const addHoverListeners = () => {
      const targets = document.querySelectorAll('a, button, [role="button"], input[type="checkbox"]');
      targets.forEach((target) => {
        target.addEventListener("mouseenter", () => setIsHovered(true));
        target.addEventListener("mouseleave", () => setIsHovered(false));
        target.addEventListener("touchstart", () => {
          setIsHovered(true);
          setIsClicked(true);
        });
        target.addEventListener("touchend", () => {
          setTimeout(() => {
            setIsHovered(false);
            setIsClicked(false);
          }, 600);
        });
      });
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("touchmove", handleTouchMove);
    window.addEventListener("touchstart", handleTouchMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    // Initial attach and set interval for dynamic elements
    addHoverListeners();
    const interval = setInterval(addHoverListeners, 1500);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchstart", handleTouchMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      clearInterval(interval);
    };
  }, [cursorX, cursorY, visible]);

  if (!visible) return null;

  return (
    <>
      {/* Central Cursor Point */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-indigo-600 rounded-full pointer-events-none z-[99999] -translate-x-1/2 -translate-y-1/2 shadow-sm"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      />

      {/* Outer Spring Glow Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[99998] -translate-x-1/2 -translate-y-1/2 border border-indigo-500/40 bg-indigo-500/10 cursor-glow"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          width: isHovered ? 64 : 32,
          height: isHovered ? 64 : 32,
          borderColor: isHovered ? "rgba(247, 37, 133, 0.7)" : "rgba(99, 91, 255, 0.5)",
          backgroundColor: isHovered ? "rgba(247, 37, 133, 0.08)" : "rgba(99, 91, 255, 0.03)",
          scale: isClicked ? 0.85 : 1,
        }}
        transition={{
          width: { type: "spring", stiffness: 300, damping: 20 },
          height: { type: "spring", stiffness: 300, damping: 20 },
          scale: { duration: 0.1 },
        }}
      />
    </>
  );
}
