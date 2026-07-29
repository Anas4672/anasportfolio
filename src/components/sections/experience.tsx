"use client";

import { motion, Variants } from "framer-motion";
import { portfolioConfig } from "@/config/portfolio.config";
import { Briefcase, Calendar, MapPin, ArrowUpRight, Building2, CheckCircle2, Sparkles, ShieldCheck } from "lucide-react";
import BlurText from "../blur-text";
import TiltCard from "../tilt-card";

export default function Experience() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="experience" className="py-24 px-6 relative bg-slate-100/50 dark:bg-slate-900/10 overflow-hidden">
      {/* Background Soft Glow Orbs */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto z-10 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs font-bold uppercase tracking-widest text-indigo-500 font-mono mb-3"
          >
            History & Milestones
          </motion.h2>
          <BlurText
            text="Professional Journey"
            animateBy="words"
            delay={120}
            className="text-3xl md:text-5xl font-display font-extrabold text-slate-900 justify-center"
          />
        </div>

        {/* Animated Timeline Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative pl-6 md:pl-12 space-y-12 ml-2 md:ml-6"
        >
          {/* Glowing Animated Laser Line */}
          <div className="absolute left-[11px] md:left-[23px] top-4 bottom-4 w-1 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 rounded-full opacity-80" />

          {portfolioConfig.experience.map((exp) => (
            <motion.div
              key={exp.id}
              variants={itemVariants}
              className="relative group"
            >
              {/* Timeline Animated Node Icon Marker */}
              <div className="absolute left-[-21px] md:left-[-35px] top-4 h-9 w-9 rounded-xl bg-white border-2 border-indigo-600 shadow-md z-10 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white group-hover:scale-110 transition-all duration-300">
                <Briefcase className="h-4 w-4" />
              </div>
              
              {/* Chronological 3D Tilt Glass Card */}
              <TiltCard className="glass-card bubble-card rounded-3xl p-6 md:p-8 border border-slate-200/90 bg-white/95 shadow-md hover:shadow-xl transition-all relative overflow-hidden">
                {/* Visual Side Accent Bar */}
                <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-indigo-600 via-purple-600 to-pink-500" />

                <div className="flex flex-col gap-6 pl-2">
                  {/* Title & Metadata Line */}
                  <div className="flex flex-wrap justify-between items-start gap-4 pb-4 border-b border-slate-200/70">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-xl md:text-2xl font-extrabold font-display text-slate-900 leading-tight">
                          {exp.role}
                        </h4>
                        <span className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-bold text-indigo-900 flex items-center gap-1">
                          <Sparkles className="h-3 w-3 text-indigo-600" />
                          Experience
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-base font-extrabold text-indigo-600">
                        <Building2 className="h-4 w-4 text-indigo-600" />
                        <span>{exp.company}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap md:flex-col md:items-end gap-2 text-xs text-slate-800 font-extrabold">
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 border border-slate-200">
                        <Calendar className="h-3.5 w-3.5 text-indigo-600" />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-pink-50 border border-pink-200 text-pink-950">
                        <MapPin className="h-3.5 w-3.5 text-pink-600" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bullet Responsibilities List */}
                  <div className="flex flex-col gap-3">
                    {exp.description.map((bullet, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-1" />
                        <p className="text-sm text-slate-800 font-semibold leading-relaxed">
                          {bullet}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Verify Action Button */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-200/70">
                    <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-500">
                      <ShieldCheck className="h-4 w-4 text-emerald-600" />
                      <span>Verified Experience</span>
                    </div>

                    <a
                      href={portfolioConfig.personalInfo.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="bubble-pill px-4 py-2 rounded-full bubble-btn-indigo text-xs font-bold flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
                    >
                      <span>Verify on LinkedIn</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
