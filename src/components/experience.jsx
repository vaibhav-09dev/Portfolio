"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase, CheckCircle2 } from "lucide-react";

const engagements = [
  {
    period: "Cantilever",
    role: "Web Developer Intern",
    focus: "Next.js, React & Node.js",
    summary:
      "Contributed full-stack production features and UX/performance improvements for live client web applications.",
    highlights: [
      "Built frontend and backend features for live client projects using Next.js, React, and Node.js.",
      "Collaborated with senior developers on performance optimization and user experience improvements.",
    ],
  },
  {
    period: "Self-Employed",
    role: "Freelance Web Developer",
    focus: "Next.js, React, Node.js & MongoDB",
    summary:
      "End-to-end delivery of custom full-stack client websites with responsive UI and content management capabilities.",
    highlights: [
      "Delivered full-stack client websites using Next.js, React, Node.js, and MongoDB, including a travel agency site and a nutritionist portfolio with responsive UI and a CMS.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-24 px-6">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Engineering{" "}
            <span className="bg-gradient-to-b from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
              Journey
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-zinc-400 sm:text-base">
            Building reliable AI architectures and full-stack software with a
            focus on speed, clarity, and measurable impact.
          </p>
        </motion.div>

        <div className="space-y-6">
          {engagements.map((item, idx) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: idx * 0.12 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl border border-zinc-800/80 bg-zinc-950/75 p-7 backdrop-blur-md transition-colors hover:border-zinc-600"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-zinc-800/80 pb-5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 text-zinc-200 transition-transform duration-300 group-hover:scale-110 group-hover:border-zinc-500">
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {item.role}
                    </h3>
                    <p className="text-sm text-zinc-400">{item.focus}</p>
                  </div>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/90 px-3.5 py-1 font-mono text-xs text-zinc-300">
                  {item.period}
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200" />
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                {item.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {item.highlights.map((point, pIdx) => (
                  <motion.li
                    key={point}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.1 + pIdx * 0.07 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-2.5 text-sm text-zinc-400"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-zinc-300" />
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
