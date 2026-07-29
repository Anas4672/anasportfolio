"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { portfolioConfig } from "@/config/portfolio.config";
import { Mail, Phone, MessageSquare, Send, CheckCircle2, AlertTriangle } from "lucide-react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import BlurText from "../blur-text";

interface ContactFormInputs {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const [btnStatus, setBtnStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormInputs>();

  const onSubmit = async () => {
    setBtnStatus("loading");
    setToast(null);

    try {
      // Simulate API post call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Trigger Confetti Celebration!
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
      });

      setBtnStatus("success");
      setToast({ type: "success", message: "Message sent successfully! Anas will get back to you soon." });
      reset();

      setTimeout(() => {
        setBtnStatus("idle");
      }, 4000);
    } catch {
      setBtnStatus("error");
      setToast({ type: "error", message: "Failed to send message. Please try again." });
      setTimeout(() => setBtnStatus("idle"), 3000);
    }
  };

  const getWaLink = () => {
    const text = encodeURIComponent("Hi Anas, I visited your portfolio and would love to connect!");
    return `https://wa.me/${portfolioConfig.personalInfo.whatsapp}?text=${text}`;
  };

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs font-bold uppercase tracking-widest text-indigo-500 font-mono mb-3"
          >
            Get In Touch
          </motion.h2>
          <BlurText
            text="Start a Conversation"
            animateBy="words"
            delay={120}
            className="text-3xl md:text-5xl font-display font-extrabold text-slate-900 justify-center"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Quick Connect Cards (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h4 className="text-lg font-bold font-display text-slate-800 mb-2">Connect Directly</h4>

            {/* Email Card */}
            <a
              href={`mailto:${portfolioConfig.personalInfo.email}`}
              onMouseEnter={() => setActiveCardIndex(0)}
              onMouseLeave={() => setActiveCardIndex(null)}
              onTouchStart={() => setActiveCardIndex(0)}
              onTouchEnd={() => setTimeout(() => setActiveCardIndex(null), 1200)}
              className={`glass-card rounded-2xl p-6 border transition-all duration-300 flex items-center gap-4 ${
                activeCardIndex === 0
                  ? "border-indigo-500 shadow-lg shadow-indigo-500/10 scale-[1.03] z-10 bg-white"
                  : activeCardIndex !== null
                  ? "border-slate-200/80 bg-white/70 blur-[4px] opacity-60 scale-[0.97]"
                  : "border-slate-200/80 bg-white/90 shadow-xs hover:border-indigo-500"
              }`}
            >
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                activeCardIndex === 0 ? "bg-indigo-500/20 text-indigo-600" : "bg-indigo-500/10 text-indigo-600"
              }`}>
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-wider block">Email Address</span>
                <span className={`text-sm font-bold truncate block transition-colors ${
                  activeCardIndex === 0 ? "text-indigo-600" : "text-slate-900"
                }`}>{portfolioConfig.personalInfo.email}</span>
              </div>
            </a>

            {/* WhatsApp Card */}
            <a
              href={getWaLink()}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => setActiveCardIndex(1)}
              onMouseLeave={() => setActiveCardIndex(null)}
              onTouchStart={() => setActiveCardIndex(1)}
              onTouchEnd={() => setTimeout(() => setActiveCardIndex(null), 1200)}
              className={`glass-card rounded-2xl p-6 border transition-all duration-300 flex items-center gap-4 ${
                activeCardIndex === 1
                  ? "border-emerald-500 shadow-lg shadow-emerald-500/10 scale-[1.03] z-10 bg-white"
                  : activeCardIndex !== null
                  ? "border-slate-200/80 bg-white/70 blur-[4px] opacity-60 scale-[0.97]"
                  : "border-slate-200/80 bg-white/90 shadow-xs hover:border-emerald-500"
              }`}
            >
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                activeCardIndex === 1 ? "bg-emerald-500/20 text-emerald-600" : "bg-emerald-500/10 text-emerald-600"
              }`}>
                <MessageSquare className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-wider block">WhatsApp Chat</span>
                <span className={`text-sm font-bold truncate block transition-colors ${
                  activeCardIndex === 1 ? "text-emerald-600" : "text-slate-900"
                }`}>{portfolioConfig.personalInfo.whatsapp}</span>
              </div>
            </a>

            {/* Phone Card */}
            <a
              href={`tel:${portfolioConfig.personalInfo.phone}`}
              onMouseEnter={() => setActiveCardIndex(2)}
              onMouseLeave={() => setActiveCardIndex(null)}
              onTouchStart={() => setActiveCardIndex(2)}
              onTouchEnd={() => setTimeout(() => setActiveCardIndex(null), 1200)}
              className={`glass-card rounded-2xl p-6 border transition-all duration-300 flex items-center gap-4 ${
                activeCardIndex === 2
                  ? "border-indigo-500 shadow-lg shadow-indigo-500/10 scale-[1.03] z-10 bg-white"
                  : activeCardIndex !== null
                  ? "border-slate-200/80 bg-white/70 blur-[4px] opacity-60 scale-[0.97]"
                  : "border-slate-200/80 bg-white/90 shadow-xs hover:border-indigo-500"
              }`}
            >
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                activeCardIndex === 2 ? "bg-indigo-500/20 text-indigo-600" : "bg-indigo-500/10 text-indigo-600"
              }`}>
                <Phone className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-wider block">Call Phone</span>
                <span className={`text-sm font-bold truncate block transition-colors ${
                  activeCardIndex === 2 ? "text-indigo-600" : "text-slate-900"
                }`}>{portfolioConfig.personalInfo.phone}</span>
              </div>
            </a>
          </div>

          {/* Contact Form Container (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-8 border border-slate-200/80 bg-white/90 shadow-sm relative overflow-hidden">
              {/* Glow overlay inside form */}
              <div className="absolute top-[-50px] right-[-50px] w-40 h-40 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />

              <h4 className="text-lg font-bold font-display text-slate-900 mb-6">Send a Message</h4>

              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                
                {/* Name field */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name-input" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    id="name-input"
                    type="text"
                    placeholder="Enter your name"
                    {...register("name", { required: "Name is required" })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm outline-none text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/10 transition-all shadow-xs"
                  />
                  {errors.name && (
                    <span className="text-[10px] text-rose-500 font-semibold mt-1 flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3" /> {errors.name.message}
                    </span>
                  )}
                </div>

                {/* Email field */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email-input" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    id="email-input"
                    type="email"
                    placeholder="name@company.com"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm outline-none text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/10 transition-all shadow-xs"
                  />
                  {errors.email && (
                    <span className="text-[10px] text-rose-500 font-semibold mt-1 flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3" /> {errors.email.message}
                    </span>
                  )}
                </div>

                {/* Message field */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="msg-input" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    id="msg-input"
                    rows={4}
                    placeholder="Tell me about your project..."
                    {...register("message", { required: "Message is required" })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm outline-none text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/10 transition-all resize-none shadow-xs"
                  />
                  {errors.message && (
                    <span className="text-[10px] text-rose-500 font-semibold mt-1 flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3" /> {errors.message.message}
                    </span>
                  )}
                </div>

                {/* Premium Animated Paper Plane Submit Button */}
                <div className="flex justify-center sm:justify-start items-center gap-4 mt-2 w-full sm:w-auto">
                  <button
                    type="submit"
                    className={`send-button select-none active:scale-95 w-full sm:w-auto ${
                      btnStatus === "loading" ? "loading" : ""
                    } ${btnStatus === "success" ? "success" : ""}`}
                    disabled={btnStatus === "loading" || btnStatus === "success"}
                  >
                    {/* Outline Spinner Animation */}
                    <div className="send-button-outline"></div>

                    {/* Default State */}
                    <div className="send-button-state send-button--default">
                      <div className="icon">
                        <Send className="h-4 w-4" />
                      </div>
                      <p>
                        {"Send Message".split("").map((char, index) => (
                          <span key={index} style={{ "--i": index } as React.CSSProperties}>
                            {char === " " ? "\u00A0" : char}
                          </span>
                        ))}
                      </p>
                    </div>

                    {/* Success/Sent State */}
                    <div className="send-button-state send-button--sent text-emerald-500">
                      <div className="icon">
                        <CheckCircle2 className="h-4 w-4" />
                      </div>
                      <p>
                        {"Sent!".split("").map((char, index) => (
                          <span key={index} style={{ "--i": index } as React.CSSProperties}>
                            {char}
                          </span>
                        ))}
                      </p>
                    </div>
                  </button>
                </div>
              </form>

              {/* Toast Messages Panel */}
              {toast && (
                <div
                  className={`mt-6 p-4 rounded-xl border flex items-center gap-3 text-xs font-semibold animate-fade-in ${
                    toast.type === "success"
                      ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                      : "bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {toast.type === "success" ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 shrink-0 text-rose-500" />
                  )}
                  <span>{toast.message}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
