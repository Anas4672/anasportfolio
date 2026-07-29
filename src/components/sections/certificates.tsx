"use client";

import { useState } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { portfolioConfig } from "@/config/portfolio.config";
import { Award, ShieldCheck, Maximize2, X, CheckCircle2, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import TiltCard from "../tilt-card";
import BlurText from "../blur-text";

export default function Certificates() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const certificates = portfolioConfig.certificates;

  // Filter categories
  const categories = ["All", "AI & Tech", "Competitions", "Industry & Internships"];

  const getFilteredCertificates = () => {
    if (activeCategory === "All") return certificates;
    if (activeCategory === "AI & Tech") {
      return certificates.filter((c) =>
        c.skillsTaught.some((s) => ["Claude AI", "Generative AI", "Anthropic", "Innovation", "AI Solution"].includes(s))
      );
    }
    if (activeCategory === "Competitions") {
      return certificates.filter((c) =>
        c.title.includes("Prize") || c.title.includes("Paper") || c.title.includes("Hackathon") || c.title.includes("Mathematical")
      );
    }
    if (activeCategory === "Industry & Internships") {
      return certificates.filter((c) =>
        c.issuer.includes("CISPRO") || c.issuer.includes("Wadhwani") || c.issuer.includes("CMTI")
      );
    }
    return certificates;
  };

  const filteredCerts = getFilteredCertificates();

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev === 0 ? certificates.length - 1 : (prev as number) - 1));
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev === certificates.length - 1 ? 0 : (prev as number) + 1));
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const currentCert = selectedIndex !== null ? certificates[selectedIndex] : null;

  return (
    <section id="certificates" className="py-24 px-6 relative bg-slate-100/50 dark:bg-slate-900/10 overflow-hidden">
      {/* Background Soft Ambient Orbs */}
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-24 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs font-bold uppercase tracking-widest text-indigo-500 font-mono mb-3"
          >
            Accreditations & Honors
          </motion.h2>
          <BlurText
            text="Verified Certificates & Recognitions"
            animateBy="words"
            delay={120}
            className="text-3xl md:text-5xl font-display font-extrabold text-slate-900 justify-center"
          />
        </div>

        {/* Master Interactive Certificate Vault Container Box */}
        <TiltCard className="glass-card bubble-card rounded-3xl p-6 sm:p-10 border border-slate-200/90 bg-white/95 shadow-xl relative overflow-hidden mb-12">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200/80 mb-8">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-indigo-600 text-white shadow-md">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold font-display text-slate-900">
                  Master Certificate Vault
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-indigo-600 mt-0.5">
                  10 Verified Accreditations • Click any certificate to open the full interactive viewer!
                </p>
              </div>
            </div>

            {/* Filter Pills Row Inside Master Box */}
            <div className="flex flex-wrap gap-2 items-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`bubble-pill px-4 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer select-none active:scale-95 ${
                    activeCategory === cat
                      ? "bg-indigo-600 text-white shadow-md"
                      : "bg-indigo-50/80 border border-indigo-100 text-indigo-950 hover:bg-indigo-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Stacking Certificate Cards Grid Inside Master Box */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredCerts.map((cert) => {
              const globalIdx = certificates.findIndex((c) => c.id === cert.id);
              return (
                <motion.div
                  key={cert.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedIndex(globalIdx)}
                  className="glass-card bubble-card rounded-2xl p-5 border border-slate-200/90 bg-white/90 shadow-2xs hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between h-full min-h-[340px]"
                >
                  <div className="flex flex-col gap-3">
                    {/* Thumbnail Image */}
                    {cert.imageUrl && (
                      <div className="w-full h-40 rounded-xl overflow-hidden relative border border-slate-200/80 bg-slate-100 group/img">
                        <img
                          src={cert.imageUrl}
                          alt={cert.title}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-slate-900/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-bold text-xs backdrop-blur-xs">
                          <Maximize2 className="h-4 w-4" />
                          <span>Touch to View Full Certificate</span>
                        </div>
                      </div>
                    )}

                    {/* Issuer Tag & Header */}
                    <div className="flex justify-between items-start gap-2 pt-1">
                      <span className="text-[10px] font-bold font-mono tracking-wider uppercase px-2.5 py-1 rounded-md bg-indigo-50 border border-indigo-100 text-indigo-900 truncate max-w-[200px]">
                        {cert.issuer}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-slate-500 shrink-0">
                        {cert.issueDate}
                      </span>
                    </div>

                    <h4 className="text-sm font-extrabold font-display text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug line-clamp-2">
                      {cert.title}
                    </h4>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-1 mt-1">
                      {cert.skillsTaught.slice(0, 3).map((skill, idx) => (
                        <span
                          key={idx}
                          className="text-[9px] font-mono font-bold text-indigo-950 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-md uppercase"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Footer */}
                  <div className="flex items-center justify-between pt-3 mt-4 border-t border-slate-200/70">
                    <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-emerald-700">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Verified</span>
                    </div>

                    <div className="bubble-pill px-3 py-1 rounded-lg bubble-btn-indigo text-[11px] font-bold flex items-center gap-1 shadow-2xs">
                      <span>View</span>
                      <Maximize2 className="h-3 w-3" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </TiltCard>

        {/* Full-Screen Interactive Lightbox Gallery Modal with Swiping Navigation */}
        <AnimatePresence>
          {currentCert && selectedIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-md"
              onClick={() => setSelectedIndex(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="relative w-full max-w-4xl max-h-[92vh] bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col p-6 sm:p-8"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Top Nav & Counter */}
                <div className="flex justify-between items-start gap-4 pb-4 border-b border-slate-200">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-indigo-600 text-white shrink-0 shadow-sm">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-extrabold font-display text-slate-900 leading-tight">
                        {currentCert.title}
                      </h3>
                      <p className="text-xs font-bold text-indigo-600 mt-0.5">
                        {currentCert.issuer} • Issued {currentCert.issueDate}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-900">
                      {selectedIndex + 1} of {certificates.length}
                    </span>
                    <button
                      onClick={() => setSelectedIndex(null)}
                      className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Modal Image Display Area with Left/Right Arrows */}
                <div className="relative my-4 overflow-hidden max-h-[55vh] flex items-center justify-center bg-slate-900 rounded-2xl border border-slate-200 p-2 group">
                  {currentCert.imageUrl && (
                    <img
                      src={currentCert.imageUrl}
                      alt={currentCert.title}
                      className="w-full h-auto object-contain rounded-xl max-h-[55vh]"
                    />
                  )}

                  {/* Left Arrow */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrev();
                    }}
                    className="absolute left-3 p-3 rounded-full bg-slate-900/80 hover:bg-indigo-600 text-white transition-all shadow-lg backdrop-blur-xs cursor-pointer active:scale-95"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>

                  {/* Right Arrow */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNext();
                    }}
                    className="absolute right-3 p-3 rounded-full bg-slate-900/80 hover:bg-indigo-600 text-white transition-all shadow-lg backdrop-blur-xs cursor-pointer active:scale-95"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </div>

                {/* Modal Footer Metadata & Verification Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>Credential ID: {currentCert.credentialId || "Verified"}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    {currentCert.credentialUrl && (
                      <a
                        href={currentCert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="bubble-pill px-4 py-2 rounded-full bubble-btn-indigo text-xs font-bold flex items-center gap-1.5 shadow-md active:scale-95"
                      >
                        <span>Verify Online</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}

                    <button
                      onClick={() => setSelectedIndex(null)}
                      className="px-5 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs active:scale-95 transition-colors cursor-pointer"
                    >
                      Close Vault
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
