"use client";

import { useState } from "react";
import { motion, Variants } from "framer-motion";
import { portfolioConfig } from "@/config/portfolio.config";
import { Award, GraduationCap, Network, Users, Sparkles, Bot, Layers, Zap, Code2, Layout, Terminal, TrendingUp, Wand2, Eye, MessageSquare, CheckCircle2, Cpu, Flame, Palette, RefreshCw } from "lucide-react";
import BlurText from "../blur-text";
import TiltCard from "../tilt-card";

// Color palettes for click-to-change animation
const PALETTES = [
  { bg: "bg-indigo-100 border-indigo-300 text-indigo-950", icon: "text-indigo-600", accent: "from-indigo-500 to-indigo-700" },
  { bg: "bg-purple-100 border-purple-300 text-purple-950", icon: "text-purple-600", accent: "from-purple-500 to-purple-700" },
  { bg: "bg-cyan-100 border-cyan-300 text-cyan-950", icon: "text-cyan-600", accent: "from-cyan-500 to-cyan-700" },
  { bg: "bg-pink-100 border-pink-300 text-pink-950", icon: "text-pink-600", accent: "from-pink-500 to-pink-700" },
  { bg: "bg-emerald-100 border-emerald-300 text-emerald-950", icon: "text-emerald-600", accent: "from-emerald-500 to-emerald-700" },
  { bg: "bg-amber-100 border-amber-300 text-amber-950", icon: "text-amber-600", accent: "from-amber-500 to-amber-700" },
  { bg: "bg-rose-100 border-rose-300 text-rose-950", icon: "text-rose-600", accent: "from-rose-500 to-rose-700" },
];

export default function About() {
  // State for individual pill color theme indexes
  const [pillThemes, setPillThemes] = useState<number[]>(
    portfolioConfig.about.passions.map((_, i) => i % PALETTES.length)
  );

  // State for global card color shift
  const [globalThemeIndex, setGlobalThemeIndex] = useState(0);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  // Click handler to cycle an individual pill's color
  const handlePillClick = (index: number) => {
    setPillThemes((prev) => {
      const next = [...prev];
      next[index] = (next[index] + 1) % PALETTES.length;
      return next;
    });
  };

  // Cycle all pills at once
  const handleCycleAllThemes = () => {
    setGlobalThemeIndex((prev) => (prev + 1) % PALETTES.length);
    setPillThemes((prev) => prev.map((curr) => (curr + 1) % PALETTES.length));
  };

  const getPassionIcon = (passion: string, colorClass: string) => {
    const p = passion.toLowerCase();
    const iconProps = `h-4 w-4 ${colorClass} shrink-0`;

    if (p.includes("artificial intelligence") || p.includes("ai")) return <Sparkles className={iconProps} />;
    if (p.includes("llm")) return <Bot className={iconProps} />;
    if (p.includes("rag")) return <Layers className={iconProps} />;
    if (p.includes("automation")) return <Zap className={iconProps} />;
    if (p.includes("full stack")) return <Code2 className={iconProps} />;
    if (p.includes("ui") || p.includes("ux")) return <Layout className={iconProps} />;
    if (p.includes("social") || p.includes("entrepreneur")) return <Users className={iconProps} />;
    if (p.includes("software") || p.includes("engineering")) return <Terminal className={iconProps} />;
    if (p.includes("business")) return <TrendingUp className={iconProps} />;
    if (p.includes("prompt")) return <Wand2 className={iconProps} />;
    if (p.includes("vision")) return <Eye className={iconProps} />;
    if (p.includes("nlp")) return <MessageSquare className={iconProps} />;

    return <Code2 className={iconProps} />;
  };

  return (
    <section id="about" className="py-24 px-6 relative bg-slate-100/50 dark:bg-slate-900/10 overflow-hidden">
      {/* Background Soft Ambient Orbs */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 -right-32 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs font-bold uppercase tracking-widest text-indigo-500 font-mono mb-3"
          >
            About Me
          </motion.h2>
          <BlurText
            text="Engineering the Future with AI & Data"
            animateBy="words"
            delay={120}
            className="text-3xl md:text-5xl font-display font-extrabold text-slate-900 justify-center"
          />
        </div>

        {/* Balanced Bento Grid Architecture (6 Cols vs 6 Cols) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Left Column: Biography, Interactive Color Passions & Spotlight (6 Cols) */}
          <div className="lg:col-span-6 flex flex-col gap-8 justify-between">
            {/* Biography Glass Card */}
            <motion.div variants={itemVariants}>
              <TiltCard className="glass-card bubble-card rounded-3xl p-8 border border-slate-200/90 bg-white/95 shadow-sm hover:shadow-xl transition-all relative overflow-hidden h-full">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xl font-extrabold font-display text-slate-900">Biography</h4>
                  <span className="px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-950 text-xs font-extrabold flex items-center gap-1.5 shadow-2xs">
                    <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                    GenAI & Data Engineering
                  </span>
                </div>
                <p className="text-slate-800 leading-relaxed font-semibold text-base">
                  {portfolioConfig.about.bio}
                </p>
              </TiltCard>
            </motion.div>

            {/* Core Passions & Expertise Bento Card with Click-to-Change Colors */}
            <motion.div variants={itemVariants} className="flex-1">
              <TiltCard className="glass-card bubble-card rounded-3xl p-8 border border-slate-200/90 bg-white/95 shadow-sm hover:shadow-xl transition-all h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
                    <div>
                      <h4 className="text-xl font-extrabold font-display text-slate-900">Core Passions & Expertise</h4>
                      <p className="text-xs font-semibold text-indigo-600 mt-0.5">Click any box to change its color dynamically!</p>
                    </div>

                    {/* Global Palette Cycle Button */}
                    <button
                      onClick={handleCycleAllThemes}
                      className="bubble-pill px-3.5 py-1.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer"
                    >
                      <Palette className="h-3.5 w-3.5" />
                      <span>Change Colors</span>
                      <RefreshCw className="h-3 w-3 opacity-80" />
                    </button>
                  </div>

                  {/* Interactive Clickable Color-Changing Passion Boxes */}
                  <div className="flex flex-wrap gap-2.5 items-center">
                    {portfolioConfig.about.passions.map((passion, index) => {
                      const palette = PALETTES[pillThemes[index] % PALETTES.length];
                      return (
                        <motion.button
                          key={index}
                          whileHover={{ scale: 1.06, y: -2 }}
                          whileTap={{ scale: 0.92 }}
                          onClick={() => handlePillClick(index)}
                          className={`bubble-pill px-4 py-2.5 rounded-xl border ${palette.bg} text-xs font-extrabold flex items-center gap-2 cursor-pointer shadow-xs transition-colors duration-300 select-none`}
                        >
                          {getPassionIcon(passion, palette.icon)}
                          <span>{passion}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Fill Spotlight Card (Eliminates All Empty Vertical Space) */}
                <div className="mt-8 pt-6 border-t border-slate-200/70 grid grid-cols-2 gap-4">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="p-4 rounded-2xl bg-gradient-to-br from-indigo-50 to-indigo-100/80 border border-indigo-200 flex items-center gap-3 shadow-2xs"
                  >
                    <div className="p-2.5 rounded-xl bg-indigo-600 text-white shrink-0 shadow-xs">
                      <Cpu className="h-5 w-5" />
                    </div>
                    <div>
                      <h6 className="text-xs font-extrabold text-slate-900">LLM Architecture</h6>
                      <p className="text-[11px] font-bold text-indigo-700 mt-0.5">RAG & Prompt Pipelines</p>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="p-4 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100/80 border border-purple-200 flex items-center gap-3 shadow-2xs"
                  >
                    <div className="p-2.5 rounded-xl bg-purple-600 text-white shrink-0 shadow-xs">
                      <Flame className="h-5 w-5" />
                    </div>
                    <div>
                      <h6 className="text-xs font-extrabold text-slate-900">Full-Stack AI</h6>
                      <p className="text-[11px] font-bold text-purple-700 mt-0.5">Next.js & Python Engine</p>
                    </div>
                  </motion.div>
                </div>
              </TiltCard>
            </motion.div>
          </div>

          {/* Right Column: Interactive Color Stats Cards & Education (6 Cols) */}
          <div className="lg:col-span-6 flex flex-col gap-8 justify-between">
            {/* Stats Grid (4 Clickable Color-Shifting Cards) */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
              {portfolioConfig.about.stats.map((stat, index) => {
                const palette = PALETTES[(index + globalThemeIndex) % PALETTES.length];

                const getIcon = (label: string) => {
                  if (label.includes("LinkedIn")) return <Users className={`h-6 w-6 ${palette.icon}`} />;
                  if (label.includes("Hackathons")) return <Award className={`h-6 w-6 ${palette.icon}`} />;
                  if (label.includes("Internships")) return <GraduationCap className={`h-6 w-6 ${palette.icon}`} />;
                  return <Network className={`h-6 w-6 ${palette.icon}`} />;
                };

                return (
                  <TiltCard
                    key={index}
                    onClick={handleCycleAllThemes}
                    className={`glass-card bubble-card rounded-3xl p-6 border flex flex-col justify-between h-[160px] shadow-sm hover:shadow-xl transition-all group cursor-pointer ${palette.bg}`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="p-3 rounded-2xl bg-white/80 border border-slate-200/60 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                        {getIcon(stat.label)}
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">Click Color</span>
                    </div>
                    <div>
                      <span className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 leading-none">
                        {stat.value}
                      </span>
                      <p className="text-xs text-slate-800 font-extrabold mt-1.5">
                        {stat.label}
                      </p>
                    </div>
                  </TiltCard>
                );
              })}
            </motion.div>

            {/* Education Glass Card */}
            <motion.div variants={itemVariants} className="flex-1">
              <TiltCard className="glass-card bubble-card rounded-3xl p-8 border border-slate-200/90 bg-white/95 shadow-sm hover:shadow-xl transition-all h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-xl font-extrabold font-display text-slate-900">Education</h4>
                    <span className="px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs font-extrabold flex items-center gap-1 shadow-2xs">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      Undergraduate
                    </span>
                  </div>

                  <div className="flex flex-col gap-6">
                    {portfolioConfig.about.education.map((edu, index) => (
                      <div key={index} className="flex gap-4 items-start">
                        <div className="h-12 w-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                          <GraduationCap className="h-6 w-6 text-indigo-600" />
                        </div>
                        <div className="flex-1 flex flex-col gap-2">
                          <div className="flex flex-wrap justify-between items-start gap-1">
                            <h5 className="font-extrabold text-base text-slate-900 leading-tight">
                              {edu.degree}
                            </h5>
                            <span className="text-xs font-mono font-extrabold text-indigo-950 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
                              {edu.duration}
                            </span>
                          </div>
                          <p className="text-xs text-indigo-700 font-extrabold">
                            {edu.school}, {edu.location}
                          </p>
                          {edu.details && (
                            <ul className="text-xs text-slate-800 space-y-2 list-disc pl-4 mt-2 font-semibold">
                              {edu.details.map((detail, idx) => (
                                <li key={idx}>{detail}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between text-xs font-mono font-bold text-slate-500">
                  <span>Institutional Member</span>
                  <span className="text-indigo-600 font-extrabold">IIC Active Member</span>
                </div>
              </TiltCard>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
