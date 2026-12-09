"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { BrainCircuit, Layers, ShieldCheck, User } from "lucide-react";

const pillars = [
  {
    icon: BrainCircuit,
    title: "Inference & Agent Orchestration",
    description:
      "Designing stateful multi-agent graphs, deterministic tool calling, and structured outputs that turn non-deterministic LLMs into reliable software.",
  },
  {
    icon: Layers,
    title: "Retrieval & Context Engineering",
    description:
      "Building hybrid dense + sparse search pipelines, semantic chunking, reranking, and long-term memory layers for grounded, low-hallucination answers.",
  },
  {
    icon: ShieldCheck,
    title: "Evaluation & Production Ops",
    description:
      "Shipping with automated LLM-as-a-judge evals, latency/token telemetry, streaming UX, and guardrails so systems hold up under real traffic.",
  },
];

export function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="relative py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Portrait Photo */}
          <motion.div
            initial={{ opacity: 0, x: -32, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="relative lg:col-span-5"
          >
            <motion.div
              animate={{ opacity: [0.25, 0.45, 0.25], scale: [0.98, 1.03, 0.98] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 mx-auto max-w-sm rounded-3xl bg-[radial-gradient(circle,rgba(255,255,255,0.08)_0%,transparent_70%)] blur-2xl"
            />
            <div className="group relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-full border border-zinc-800 bg-zinc-950/90 shadow-2xl transition-colors duration-300 hover:border-zinc-600">
              {!imgError ? (
                <img
                  src="/profile.jpg"
                  alt="Vaibhav Singh — AI Engineer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover grayscale-[20%] transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-zinc-900 via-zinc-950 to-black p-6 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-zinc-700 bg-zinc-900 text-zinc-400">
                    <User className="h-10 w-10" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-zinc-200">
                    Photo Unavailable
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            </div>
          </motion.div>

          {/* Right: About Copy */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="text-center lg:col-span-7 lg:text-left"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
               About
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Bridging Foundation Models &amp;{" "}
              <span className="bg-gradient-to-b from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
                Production Systems
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg lg:mx-0">
              I'm Vaibhav Singh, an AI Engineer who builds end-to-end products around large language models. From vector indexing and tool orchestration in FastAPI to streaming responses into a Next.js frontend, I focus on making complex AI workflows feel fast, predictable, and easy to use.
            </p>
          </motion.div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-zinc-800/80 bg-zinc-950/70 p-7 backdrop-blur-md transition-colors hover:border-zinc-600"
              >
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 text-zinc-200 transition-transform duration-300 group-hover:scale-110 group-hover:border-zinc-500">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-zinc-100">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
