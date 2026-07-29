"use client";

import { motion, Variants } from "framer-motion";
import { portfolioConfig } from "@/config/portfolio.config";
import * as Icons from "lucide-react";
import TiltCard from "../tilt-card";

import BlurText from "../blur-text";

export default function Skills() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const getSkillIconAndBadge = (skillName: string) => {
    const s = skillName.toLowerCase();
    if (s.includes("python")) return { icon: <Icons.Terminal className="h-4 w-4 text-amber-600 shrink-0" />, style: "bg-amber-500/10 border-amber-500/30 text-amber-950 hover:bg-amber-500/20" };
    if (s.includes("javascript") || s.includes("js")) return { icon: <Icons.Code2 className="h-4 w-4 text-yellow-600 shrink-0" />, style: "bg-yellow-500/10 border-yellow-500/30 text-yellow-950 hover:bg-yellow-500/20" };
    if (s.includes("sql")) return { icon: <Icons.Database className="h-4 w-4 text-sky-600 shrink-0" />, style: "bg-sky-500/10 border-sky-500/30 text-sky-950 hover:bg-sky-500/20" };
    if (s.includes("html")) return { icon: <Icons.Layout className="h-4 w-4 text-orange-600 shrink-0" />, style: "bg-orange-500/10 border-orange-500/30 text-orange-950 hover:bg-orange-500/20" };
    if (s.includes("css")) return { icon: <Icons.Palette className="h-4 w-4 text-blue-600 shrink-0" />, style: "bg-blue-500/10 border-blue-500/30 text-blue-950 hover:bg-blue-500/20" };
    if (s.includes("react")) return { icon: <Icons.Atom className="h-4 w-4 text-cyan-600 shrink-0" />, style: "bg-cyan-500/10 border-cyan-500/30 text-cyan-950 hover:bg-cyan-500/20" };
    if (s.includes("next")) return { icon: <Icons.Zap className="h-4 w-4 text-indigo-600 shrink-0" />, style: "bg-indigo-500/10 border-indigo-500/30 text-indigo-950 hover:bg-indigo-500/20" };
    if (s.includes("tensorflow")) return { icon: <Icons.Cpu className="h-4 w-4 text-amber-600 shrink-0" />, style: "bg-amber-500/10 border-amber-500/30 text-amber-950 hover:bg-amber-500/20" };
    if (s.includes("pytorch")) return { icon: <Icons.Flame className="h-4 w-4 text-orange-600 shrink-0" />, style: "bg-orange-500/10 border-orange-500/30 text-orange-950 hover:bg-orange-500/20" };
    if (s.includes("scikit")) return { icon: <Icons.Workflow className="h-4 w-4 text-blue-600 shrink-0" />, style: "bg-blue-500/10 border-blue-500/30 text-blue-950 hover:bg-blue-500/20" };
    if (s.includes("ollama")) return { icon: <Icons.Box className="h-4 w-4 text-purple-600 shrink-0" />, style: "bg-purple-500/10 border-purple-500/30 text-purple-950 hover:bg-purple-500/20" };
    if (s.includes("generative ai") || s.includes("genai")) return { icon: <Icons.Sparkles className="h-4 w-4 text-pink-600 shrink-0" />, style: "bg-pink-500/10 border-pink-500/30 text-pink-950 hover:bg-pink-500/20" };
    if (s.includes("llm")) return { icon: <Icons.Bot className="h-4 w-4 text-indigo-600 shrink-0" />, style: "bg-indigo-500/10 border-indigo-500/30 text-indigo-950 hover:bg-indigo-500/20" };
    if (s.includes("rag")) return { icon: <Icons.Layers className="h-4 w-4 text-purple-600 shrink-0" />, style: "bg-purple-500/10 border-purple-500/30 text-purple-950 hover:bg-purple-500/20" };
    if (s.includes("prompt")) return { icon: <Icons.Wand2 className="h-4 w-4 text-violet-600 shrink-0" />, style: "bg-violet-500/10 border-violet-500/30 text-violet-950 hover:bg-violet-500/20" };
    if (s.includes("vision")) return { icon: <Icons.Eye className="h-4 w-4 text-teal-600 shrink-0" />, style: "bg-teal-500/10 border-teal-500/30 text-teal-950 hover:bg-teal-500/20" };
    if (s.includes("nlp")) return { icon: <Icons.MessageSquare className="h-4 w-4 text-emerald-600 shrink-0" />, style: "bg-emerald-500/10 border-emerald-500/30 text-emerald-950 hover:bg-emerald-500/20" };
    if (s.includes("postgres")) return { icon: <Icons.Database className="h-4 w-4 text-indigo-600 shrink-0" />, style: "bg-indigo-500/10 border-indigo-500/30 text-indigo-950 hover:bg-indigo-500/20" };
    if (s.includes("mysql")) return { icon: <Icons.Server className="h-4 w-4 text-cyan-600 shrink-0" />, style: "bg-cyan-500/10 border-cyan-500/30 text-cyan-950 hover:bg-cyan-500/20" };
    if (s.includes("pandas")) return { icon: <Icons.FileSpreadsheet className="h-4 w-4 text-emerald-600 shrink-0" />, style: "bg-emerald-500/10 border-emerald-500/30 text-emerald-950 hover:bg-emerald-500/20" };
    if (s.includes("numpy")) return { icon: <Icons.Binary className="h-4 w-4 text-blue-600 shrink-0" />, style: "bg-blue-500/10 border-blue-500/30 text-blue-950 hover:bg-blue-500/20" };
    if (s.includes("figma")) return { icon: <Icons.Figma className="h-4 w-4 text-pink-600 shrink-0" />, style: "bg-pink-500/10 border-pink-500/30 text-pink-950 hover:bg-pink-500/20" };
    if (s.includes("ui")) return { icon: <Icons.Layout className="h-4 w-4 text-indigo-600 shrink-0" />, style: "bg-indigo-500/10 border-indigo-500/30 text-indigo-950 hover:bg-indigo-500/20" };
    if (s.includes("ux")) return { icon: <Icons.Compass className="h-4 w-4 text-purple-600 shrink-0" />, style: "bg-purple-500/10 border-purple-500/30 text-purple-950 hover:bg-purple-500/20" };
    if (s.includes("poster")) return { icon: <Icons.Image className="h-4 w-4 text-rose-600 shrink-0" />, style: "bg-rose-500/10 border-rose-500/30 text-rose-950 hover:bg-rose-500/20" };

    return { icon: <Icons.Code2 className="h-4 w-4 text-indigo-600 shrink-0" />, style: "bg-indigo-500/10 border-indigo-500/30 text-indigo-950 hover:bg-indigo-500/20" };
  };

  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs font-bold uppercase tracking-widest text-indigo-600 font-mono mb-3"
          >
            Capabilities
          </motion.h2>
          <BlurText
            text="Technical Stack & Expertise"
            animateBy="words"
            delay={120}
            className="text-3xl md:text-5xl font-display font-extrabold text-slate-900 justify-center"
          />
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {portfolioConfig.skills.map((category, index) => {
            const iconMap = Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>;
            const IconComponent = iconMap[category.icon] || Icons.Code2;

            return (
              <motion.div key={index} variants={itemVariants}>
                <TiltCard className="glass-card rounded-2xl p-6 border border-slate-200/80 bg-white/90 shadow-sm glass-card-hover group relative overflow-hidden h-full">
                  {/* Glow Overlay on Card Hover */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 via-purple-500/0 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  {/* Card Title Bar */}
                  <div className="flex items-center justify-between border-b border-slate-200/60 pb-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-xs">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <span className="font-display font-extrabold text-base text-slate-900">
                        {category.title}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-full">
                      {category.skills.length} Items
                    </span>
                  </div>

                  {/* Skills Tags List with Matching Logos */}
                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill, idx) => {
                      const { icon, style } = getSkillIconAndBadge(skill);

                      return (
                        <div
                          key={idx}
                          className={`px-3 py-1.5 rounded-xl text-xs border flex items-center gap-2 transition-all duration-300 font-bold select-none shadow-2xs cursor-default active:scale-95 ${style}`}
                        >
                          {icon}
                          <span>{skill}</span>
                        </div>
                      );
                    })}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
