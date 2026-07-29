"use client";

import { portfolioConfig } from "@/config/portfolio.config";
import { Github, Linkedin, Mail, ArrowUp, Quote } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-200/90 py-12 px-6 bg-slate-100/90 backdrop-blur-md relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Left Side: Name & Copyright */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <span className="text-lg font-extrabold font-display text-slate-900">
              {portfolioConfig.personalInfo.name}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-900 text-[10px] font-extrabold font-mono">
              AI Engineer
            </span>
          </div>
          <span className="text-xs text-slate-700 font-bold">
            © {new Date().getFullYear()} {portfolioConfig.personalInfo.name}. All Rights Reserved.
          </span>
        </div>

        {/* Center: Quote Dialogue Box ("Pressure is a privilege") */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bubble-pill px-6 py-3 rounded-2xl bg-white border border-indigo-200/80 shadow-sm flex items-center gap-3"
        >
          <div className="p-2 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 shrink-0">
            <Quote className="h-4 w-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-extrabold text-slate-900 tracking-tight italic">
              &quot;Pressure is a privilege.&quot;
            </span>
            <span className="text-[10px] font-bold font-mono text-indigo-700">
              — Personal Philosophy
            </span>
          </div>
        </motion.div>

        {/* Right Side: High-Contrast Social Icons & Scroll to Top */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <a
              href={portfolioConfig.personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-900 text-white hover:bg-indigo-600 transition-colors shadow-xs active:scale-95"
              aria-label="GitHub Profile"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={portfolioConfig.personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-900 text-white hover:bg-indigo-600 transition-colors shadow-xs active:scale-95"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${portfolioConfig.personalInfo.email}`}
              className="p-2.5 rounded-xl bg-slate-900 text-white hover:bg-indigo-600 transition-colors shadow-xs active:scale-95"
              aria-label="Send Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="bubble-pill h-10 w-10 rounded-xl border border-indigo-200 bg-white text-slate-900 hover:text-indigo-600 flex items-center justify-center shadow-xs active:scale-95 cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-4.5 w-4.5 font-bold" />
          </button>
        </div>
      </div>
    </footer>
  );
}
