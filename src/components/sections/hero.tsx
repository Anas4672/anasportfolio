"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useCallback } from "react";
import { portfolioConfig } from "@/config/portfolio.config";
import { ArrowUpRight, Github, Linkedin, MessageSquare, Download, Mail } from "lucide-react";

import MaskedHeading from "@/components/masked-heading";

const titles = [
  "Generative AI Engineer",
  "Machine Learning Specialist",
  "RAG Architect",
  "Full Stack AI Developer"
];

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const advanceTitle = useCallback(() => {
    setIsDeleting(false);
    setTitleIndex((prev) => (prev + 1) % titles.length);
  }, []);

  useEffect(() => {
    const activeTitle = titles[titleIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting && charIndex === activeTitle.length) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex === 0) {
      timer = setTimeout(advanceTitle, 0);
    } else if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(activeTitle.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
      }, 50);
    } else {
      timer = setTimeout(() => {
        setTypedText(activeTitle.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      }, 100);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, titleIndex, advanceTitle]);

  const getWaLink = () => {
    const text = encodeURIComponent("Hi Anas, I visited your portfolio and would love to connect!");
    return `https://wa.me/${portfolioConfig.personalInfo.whatsapp}?text=${text}`;
  };

  return (
    <section
      id="hero"
      className="min-h-screen relative pt-24 pb-20 px-6 overflow-hidden bg-slate-50/60"
    >
      {/* Soft Cloudy Ambient Gradient Overlay Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(241,245,249,0.8),_transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full z-10 relative flex flex-col gap-16">
        
        {/* Status Badge Top Bar */}
        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-bold text-slate-800"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for New Projects & Internships</span>
          </motion.div>
        </div>

        {/* Hero Front Page Typographic Title Layout with MaskedHeading */}
        <div className="relative flex flex-col items-center justify-center text-center py-4">
          
          {/* Animated Masked Heading from React Bits */}
          <div className="w-full flex justify-center items-center select-none py-2">
            <MaskedHeading
              text="ANAS A"
              tag="h1"
              src="/hero_masked_bg.jpg"
              fillScale={1.35}
              parallax={32}
              drift={16}
              reveal="rise"
              trigger="view"
              weight={900}
              textScale={0.13}
              tracking={-0.03}
              align="center"
              className="drop-shadow-xl"
            />
          </div>

          {/* Grid Layout: Left Bio + Center Cutout Photo + Right Social Pills */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full mt-8 lg:mt-12">
            
            {/* Left Column: Role & Bio & Action CTAs (3 Cols) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-3 flex flex-col items-center lg:items-start text-center lg:text-left gap-4"
            >
              <h3 className="text-xl sm:text-2xl font-extrabold font-display text-slate-900">
                AI & Data Science Specialist
              </h3>
              
              <div className="h-8 text-sm sm:text-base font-mono text-indigo-600 font-bold flex items-center">
                <span>{typedText}</span>
                <span className="w-1.5 h-5 ml-1 bg-indigo-600 animate-pulse" />
              </div>

              <p className="text-sm text-slate-700 font-medium leading-relaxed max-w-sm">
                Designing intelligent AI solutions, LLM architectures, and seamless full-stack applications that are clear, usable, and impactful.
              </p>

              <div className="flex flex-wrap gap-3 mt-2 justify-center lg:justify-start w-full">
                <a
                  href="#contact"
                  className="uiverse-btn uiverse-btn-indigo px-6 py-3 rounded-full text-xs font-bold flex items-center justify-center gap-2 active:scale-95 shadow-md"
                >
                  <span className="flex items-center gap-2">
                    Let&apos;s collaborate
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>

                <a
                  href={portfolioConfig.personalInfo.resumeUrl}
                  download
                  className="uiverse-btn uiverse-btn-slate px-6 py-3 rounded-full text-xs font-bold flex items-center justify-center gap-2 active:scale-95"
                >
                  <span className="flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Resume PDF
                  </span>
                </a>
              </div>
            </motion.div>

            {/* Center Column: Clean Cutout Portrait (Slightly Smaller & Balanced) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-6 flex justify-center items-end relative z-20 overflow-visible"
            >
              <div className="relative flex items-center justify-center group -mt-2 sm:-mt-4 md:-mt-8 lg:-mt-10">
                <img
                  src="/anas_cutout_trimmed.png?v=5"
                  alt="Anas A"
                  className="w-[220px] sm:w-[300px] md:w-[360px] lg:w-[420px] xl:w-[460px] max-w-[80vw] h-auto object-contain relative z-10 transition-transform duration-500 group-hover:scale-[1.03] filter drop-shadow-lg"
                />
              </div>
            </motion.div>

            {/* Right Column: Vertical Social Link Pills (3 Cols) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-3 flex flex-col items-center lg:items-end gap-3"
            >
              <a
                href={portfolioConfig.personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="w-48 px-5 py-3 rounded-full bubble-btn-github text-white font-bold text-xs flex items-center justify-between shadow-md active:scale-95"
              >
                <div className="flex items-center gap-2.5">
                  <Github className="h-4 w-4 text-white" />
                  <span>GitHub</span>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 text-white/80" />
              </a>

              <a
                href={portfolioConfig.personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-48 px-5 py-3 rounded-full bubble-btn-linkedin text-white font-bold text-xs flex items-center justify-between shadow-md active:scale-95"
              >
                <div className="flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-white" />
                  <span>LinkedIn</span>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 text-white/80" />
              </a>

              <a
                href={getWaLink()}
                target="_blank"
                rel="noreferrer"
                className="w-48 px-5 py-3 rounded-full bubble-btn-whatsapp text-white font-bold text-xs flex items-center justify-between shadow-md active:scale-95"
              >
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="h-4 w-4 text-white" />
                  <span>WhatsApp</span>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 text-white/80" />
              </a>

              <a
                href={`mailto:${portfolioConfig.personalInfo.email}`}
                className="w-48 px-5 py-3 rounded-full bubble-btn-email text-white font-bold text-xs flex items-center justify-between shadow-md active:scale-95"
              >
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-white" />
                  <span>Email</span>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 text-white/80" />
              </a>
            </motion.div>
          </div>
        </div>

        {/* "HAVE A PROJECT IN MIND?" Project Collaboration Banner (Inspired by Screenshot 1) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full glass-card bubble-card rounded-3xl p-8 sm:p-12 border border-slate-200/90 bg-white/90 shadow-lg text-center flex flex-col items-center gap-6 relative overflow-hidden"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <span>Available for New Projects</span>
          </div>

          {/* Headline & Subtitle */}
          <div className="max-w-2xl flex flex-col gap-3">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black font-display text-slate-900 tracking-tight uppercase">
              HAVE A PROJECT IN MIND?
            </h2>
            <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed">
              Together, we can create something clear and impactful. Let&apos;s collaborate to bring your AI, Machine Learning, and web engineering ideas to life.
            </p>
          </div>

          {/* Center Dark Pill CTA Button */}
          <a
            href="#contact"
            className="uiverse-btn uiverse-btn-indigo px-8 py-3.5 rounded-full font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg active:scale-95"
          >
            <span className="flex items-center gap-2">
              Contact Me
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>

          {/* Bottom Social Pills Row */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 mt-4 pt-6 border-t border-slate-200/70 w-full">

            <a
              href={portfolioConfig.personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-full bubble-btn-github font-bold text-xs flex items-center gap-2 active:scale-95"
            >
              <Github className="h-4 w-4 text-white" />
              <span>GitHub</span>
            </a>

            <a
              href={portfolioConfig.personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-full bubble-btn-linkedin font-bold text-xs flex items-center gap-2 active:scale-95"
            >
              <Linkedin className="h-4 w-4 text-white" />
              <span>LinkedIn</span>
            </a>

            <a
              href={getWaLink()}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-full bubble-btn-whatsapp font-bold text-xs flex items-center gap-2 active:scale-95"
            >
              <MessageSquare className="h-4 w-4 text-white" />
              <span>WhatsApp</span>
            </a>

            <a
              href={`mailto:${portfolioConfig.personalInfo.email}`}
              className="px-4 py-2.5 rounded-full bubble-btn-email font-bold text-xs flex items-center gap-2 active:scale-95"
            >
              <Mail className="h-4 w-4 text-white" />
              <span>Email</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
