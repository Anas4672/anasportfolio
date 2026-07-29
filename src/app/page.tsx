"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import WalletLoader from "@/components/wallet-loader";
import Navbar from "@/components/navbar";
import CustomCursor from "@/components/custom-cursor";
import BackgroundGlow from "@/components/background-glow";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Skills from "@/components/sections/skills";
import Experience from "@/components/sections/experience";
import dynamic from "next/dynamic";

const Projects = dynamic(() => import("@/components/sections/projects"), {
  loading: () => (
    <div className="h-[400px] flex items-center justify-center text-slate-400 font-mono text-xs">
      Loading Projects Grid...
    </div>
  ),
  ssr: false,
});


const Contact = dynamic(() => import("@/components/sections/contact"), {
  loading: () => (
    <div className="h-[400px] flex items-center justify-center text-slate-400 font-mono text-xs">
      Loading Contact Form...
    </div>
  ),
  ssr: false,
});

import Footer from "@/components/footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "ANAS A",
    "jobTitle": "Generative AI & Machine Learning Specialist",
    "url": "https://github.com/Anas4672",
    "email": "anasimbran@gmail.com",
    "telephone": "+919043795926",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Kallakurichi",
      "addressRegion": "Tamil Nadu",
      "addressCountry": "India"
    },
    "sameAs": [
      "https://github.com/Anas4672",
      "https://www.linkedin.com/in/anas-a-184495297/"
    ]
  };

  return (
    <>
      {/* Search engine SEO metadata structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Wallet Payment-Card Loader Screen */}
      <AnimatePresence mode="wait">
        {loading && (
          <WalletLoader key="loader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main SaaS App Layout */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative min-h-screen flex flex-col overflow-hidden"
        >
          {/* Custom Interactive Magnetic cursor */}
          <CustomCursor />

          {/* Premium Glowing Backgrounds */}
          <BackgroundGlow />

          {/* Navigation Bar */}
          <Navbar />

          {/* Core Sections Grid */}
          <main className="flex-1 w-full flex flex-col">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Contact />
          </main>

          {/* SaaS Footer */}
          <Footer />
        </motion.div>
      )}
    </>
  );
}
