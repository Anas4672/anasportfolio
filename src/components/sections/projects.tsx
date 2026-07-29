"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioConfig, ProjectConfig } from "@/config/portfolio.config";
import { Search, Github, ExternalLink, Sparkles, Pin } from "lucide-react";
import TiltCard from "../tilt-card";
import BlurText from "../blur-text";

export default function Projects() {
  const [projects] = useState<ProjectConfig[]>(portfolioConfig.projectsOverride);
  const [searchQuery, setSearchQuery] = useState("");


  // Filtering logic
  const filteredProjects = projects.filter((project) => {
    return (
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.techStack.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs font-bold uppercase tracking-widest text-indigo-500 font-mono mb-3"
          >
            Portfolio
          </motion.h2>
          <BlurText
            text="Engineering Live Systems"
            animateBy="words"
            delay={120}
            className="text-3xl md:text-5xl font-display font-extrabold text-slate-900 justify-center"
          />
        </div>

        {/* Filter Controls Row */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-12">
          {/* Single All Projects Button Indicator */}
          <div className="flex items-center gap-2">
            <span className="px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide bg-indigo-600 text-white shadow-md shadow-indigo-600/20 select-none">
              All Projects ({filteredProjects.length})
            </span>
          </div>

          {/* Search Input Box */}
          <div className="relative w-full sm:w-80">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              placeholder="Search stack, title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm outline-none text-slate-900 placeholder-slate-400 focus:border-indigo-600 transition-colors shadow-xs"
            />
          </div>
        </div>

        {/* Cards Grid Layout */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={project.id}
              >
                <TiltCard className="glass-card bubble-card rounded-3xl p-6 border border-slate-200/90 bg-white/95 flex flex-col justify-between h-[380px] hover:shadow-xl group relative overflow-hidden transition-all">
                {/* Glowing top indicator bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-80 group-hover:opacity-100 transition-opacity" />

                {/* Card Main Info */}
                <div className="flex flex-col gap-4">
                  {/* Header Row */}
                  <div className="flex justify-between items-start gap-4">
                    {/* Title & Icons */}
                    <div className="flex items-center gap-2">
                      <h4 className="text-lg font-extrabold font-display text-slate-900 tracking-tight leading-snug group-hover:text-indigo-600 transition-colors">
                        {project.title}
                      </h4>
                      {project.isPinned && (
                        <Pin className="h-4 w-4 text-pink-500 shrink-0" />
                      )}
                      {project.isFeatured && (
                        <Sparkles className="h-4 w-4 text-amber-500 shrink-0" />
                      )}
                    </div>

                    {/* Category Badge */}
                    <span className="text-[10px] font-bold font-mono tracking-widest uppercase px-2.5 py-1 rounded-md bg-indigo-50 border border-indigo-100 text-indigo-900 shrink-0">
                      {project.category}
                    </span>
                  </div>

                  {/* Short Description */}
                  <p className="text-xs text-slate-800 leading-relaxed font-semibold line-clamp-4">
                    {project.description}
                  </p>
                </div>

                {/* Card Bottom Area (Tech Stack + Interactive Buttons) */}
                <div className="flex flex-col gap-4 mt-6">
                  {/* Tech Stack Row */}
                  <div className="flex flex-wrap gap-1.5 max-h-[64px] overflow-hidden">
                    {project.techStack.slice(0, 4).map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-[9px] font-mono font-extrabold text-indigo-950 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded-full uppercase"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="text-[9px] font-mono font-bold text-slate-600 px-1 self-center">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>

                  {/* CTA Buttons - Colorful Animated Bubble Buttons */}
                  <div className="flex items-center gap-3 pt-3 border-t border-slate-200/70">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="bubble-pill bubble-btn-github flex-1 py-2.5 px-3 rounded-full text-xs font-bold transition-all select-none active:scale-95 text-center flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <Github className="h-3.5 w-3.5 text-white" />
                      <span>GitHub Code</span>
                    </a>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="bubble-pill bubble-btn-indigo flex-1 py-2.5 px-3 rounded-full text-xs font-bold transition-all select-none active:scale-95 text-center flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <ExternalLink className="h-3.5 w-3.5 text-white" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Fallback no items */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-slate-400 font-mono text-xs">
            No projects found matching search filter.
          </div>
        )}
      </div>
    </section>
  );
}
