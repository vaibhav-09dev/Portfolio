"use client";

import React from "react";
import { motion } from "framer-motion";
import { FlipWords } from "@/components/ui/flip-words";
import {
  ArrowDown,
  Bot,
  Cpu,
  Database,
  FileText,
  Terminal,
} from "lucide-react";

const focusAreas = [
  {
    icon: Bot,
    label: "Agentic Systems",
    detail: "Multi-agent orchestration & tool-use",
  },
  {
    icon: Database,
    label: "Hybrid RAG",
    detail: "Vector + semantic retrieval pipelines",
  },
  {
    icon: Cpu,
    label: "Tool Calling & Evals",
    detail: "Function calling, guardrails & output evals",
  },
  {
    icon: Terminal,
    label: "Full-Stack AI",
    detail: "Production Python, FastAPI & Next.js",
  },
];

export function Hero() {
  const specializations = [
    "LLM Systems",
    "Autonomous Agents",
    "RAG Architectures",
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24 pb-14"
    >
      {/* Classy Ambient Background Animations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        {/* Soft breathing radial spotlight */}
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.35, 0.55, 0.35],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.09)_0%,rgba(161,161,170,0.03)_45%,transparent_72%)] blur-2xl sm:h-[680px] sm:w-[680px]"
        />

        {/* Drifting secondary ambient glow */}
        <motion.div
          animate={{
            x: [-40, 40, -40],
            y: [-25, 25, -25],
            opacity: [0.2, 0.38, 0.2],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute h-[380px] w-[620px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,244,245,0.06)_0%,transparent_70%)] blur-3xl"
        />

        {/* Slow-rotating outer architectural ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute h-[540px] w-[540px] rounded-full border border-zinc-800/50 sm:h-[720px] sm:w-[720px]"
        >
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-zinc-300/70 shadow-[0_0_12px_rgba(255,255,255,0.65)]" />
        </motion.div>

        {/* Counter-rotating inner dashed orbital ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute h-[380px] w-[380px] rounded-full border border-dashed border-zinc-800/45 sm:h-[500px] sm:w-[500px]"
        >
          <span className="absolute bottom-6 right-10 h-1.5 w-1.5 rounded-full bg-zinc-400/60 shadow-[0_0_10px_rgba(255,255,255,0.45)]" />
        </motion.div>

        {/* Subtle horizon shimmer line */}
        <motion.div
          animate={{
            opacity: [0.15, 0.45, 0.15],
            scaleX: [0.85, 1.05, 0.85],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute h-px w-[80%] max-w-4xl bg-gradient-to-r from-transparent via-zinc-400/25 to-transparent"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-950/80 px-4 py-1.5 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-xs tracking-wide text-zinc-300">
            AI Engineer &bull; | Full Stack Devloper
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            Vaibhav
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-3 text-2xl font-medium text-zinc-400 sm:text-3xl md:text-4xl"
        >
          <span>Architecting</span>
          <FlipWords
            words={specializations}
            duration={2200}
            className="font-mono font-semibold text-white dark:text-white text-2xl sm:text-3xl md:text-4xl"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400 sm:text-xl"
        >
         I build full-stack AI applications—bridging Python-based agent orchestration and RAG pipelines with fast, responsive web interfaces. I focus on turning foundation models into reliable, production-ready software.
        </motion.p>

        {/* Minimalist Editorial Action Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-5"
        >
          <motion.a
            whileHover={{ y: 2 }}
            whileTap={{ scale: 0.96 }}
            href="#projects"
            className="group inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-zinc-300 transition hover:text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-700 bg-zinc-950/90 transition group-hover:border-stone-400">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
            Explore Work
          </motion.a>

          <span className="h-3 w-px bg-zinc-800" />

          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            href="/Vaibhav_Singh_Resume1.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 transition hover:text-white"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </motion.a>

          <span className="h-3 w-px bg-zinc-800" />

          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-200/20 bg-stone-100/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-stone-200 transition hover:border-stone-200/40 hover:bg-stone-100/15 hover:text-white"
          >
            Let&apos;s Talk
          </motion.a>
        </motion.div>

        {/* Focus Strip */}
        <div className="mt-12 grid grid-cols-1 gap-3.5 text-left sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <motion.div
                key={area.label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.5 + index * 0.08 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-zinc-800/80 bg-zinc-950/75 p-4 backdrop-blur-md transition-colors hover:border-zinc-600"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-700/80 bg-zinc-900 text-zinc-200 transition-colors group-hover:border-zinc-500 group-hover:text-white">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-zinc-100">
                    {area.label}
                  </h3>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                  {area.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
