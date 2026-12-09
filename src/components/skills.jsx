"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Boxes,
  Cpu,
  Database,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const skills = [
  { name: "RAG", icon: Layers, color: "text-cyan-400" },
  
  { name: "LLM Agents", icon: Bot, color: "text-violet-400" },
  
  { name: "Vector Databases", icon: Boxes, color: "text-indigo-400" },
  {
    name: "LangChain",
    image: "https://cdn.simpleicons.org/langchain/22c55e",
    fallbackIcon: Layers,
    color: "text-green-400",
  },
  {
    name: "LangGraph",
    image: "https://cdn.simpleicons.org/langchain/38bdf8",
    fallbackIcon: Bot,
    color: "text-sky-400",
  },
  {
    name: "Pinecone",
    image: "https://cdn.simpleicons.org/pinecone/2dd4bf",
    fallbackIcon: Boxes,
    color: "text-teal-400",
  },
  {
    name: "Ollama",
    image: "https://cdn.simpleicons.org/ollama/f4f4f5",
    fallbackIcon: Cpu,
    color: "text-zinc-200",
  },
  {
    name: "Python",
    image: "https://cdn.simpleicons.org/python",
    fallbackIcon: Cpu,
    color: "text-yellow-400",
  },
  {
    name: "JavaScript",
    image: "https://cdn.simpleicons.org/javascript",
    fallbackIcon: Cpu,
    color: "text-yellow-300",
  },
  {
    name: "TypeScript",
    image: "https://cdn.simpleicons.org/typescript",
    fallbackIcon: Cpu,
    color: "text-blue-400",
  },
  { name: "SQL", icon: Database, color: "text-orange-400" },
  {
    name: "FastAPI",
    image: "https://cdn.simpleicons.org/fastapi",
    fallbackIcon: Globe,
    color: "text-teal-400",
  },
  {
    name: "Node.js",
    image: "https://cdn.simpleicons.org/nodedotjs",
    fallbackIcon: Globe,
    color: "text-green-500",
  },
  {
    name: "Express",
    image: "https://cdn.simpleicons.org/express/e4e4e7",
    fallbackIcon: Globe,
    color: "text-zinc-200",
  },
  { name: "REST APIs", icon: Globe, color: "text-sky-400" },
  {
    name: "PostgreSQL",
    image: "https://cdn.simpleicons.org/postgresql",
    fallbackIcon: Database,
    color: "text-blue-400",
  },
  {
    name: "MongoDB",
    image: "https://cdn.simpleicons.org/mongodb",
    fallbackIcon: Database,
    color: "text-green-400",
  },
  {
    name: "React",
    image: "https://cdn.simpleicons.org/react",
    fallbackIcon: Sparkles,
    color: "text-cyan-400",
  },
  {
    name: "Next.js",
    image: "https://cdn.simpleicons.org/nextdotjs/ffffff",
    fallbackIcon: Globe,
    color: "text-white",
  },
  {
    name: "Git",
    image: "https://cdn.simpleicons.org/git",
    fallbackIcon: Boxes,
    color: "text-orange-500",
  },
  {
    name: "GitHub",
    image: "https://cdn.simpleicons.org/github/ffffff",
    fallbackIcon: Boxes,
    color: "text-white",
  },
  {
    name: "Postman",
    image: "https://cdn.simpleicons.org/postman",
    fallbackIcon: Globe,
    color: "text-orange-400",
  },
  {
    name: "Vercel",
    image: "https://cdn.simpleicons.org/vercel/ffffff",
    fallbackIcon: Globe,
    color: "text-white",
  },
];

function TechItem({ skill, index }) {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = skill.icon || skill.fallbackIcon || Sparkles;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.025, 0.45) }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -5 }}
      className="group relative flex flex-col items-center justify-center px-3 py-2 text-center"
    >
      <div className="relative flex h-16 w-16 items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-110 sm:h-20 sm:w-20">
        {skill.image && !imgFailed ? (
          <img
            src={skill.image}
            alt={skill.name}
            onError={() => setImgFailed(true)}
            className="h-12 w-12 object-contain opacity-90 drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)] transition duration-300 group-hover:opacity-100 group-hover:drop-shadow-[0_0_16px_rgba(255,255,255,0.25)] sm:h-14 sm:w-14"
          />
        ) : (
          <Icon
            className={`h-12 w-12 opacity-90 transition duration-300 group-hover:opacity-100 group-hover:drop-shadow-[0_0_14px_rgba(255,255,255,0.25)] sm:h-14 sm:w-14 ${
              skill.color || "text-zinc-300"
            }`}
          />
        )}
      </div>

      <span className="mt-2.5 text-sm font-medium tracking-wide text-zinc-400 transition-colors duration-300 group-hover:text-white">
        {skill.name}
      </span>

      <span className="mt-1.5 h-px w-0 bg-gradient-to-r from-transparent via-zinc-400 to-transparent transition-all duration-300 group-hover:w-10" />
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
             Technical Stack
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Tools &amp;{" "}
            <span className="bg-gradient-to-b from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
              Frameworks
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            The models, languages, databases, and engineering tools I use to
            build production AI systems.
          </p>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="h-px w-full origin-center bg-gradient-to-r from-transparent via-zinc-800 to-transparent"
        />

        <div className="py-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-10 sm:gap-x-14 sm:gap-y-14">
          {skills.map((skill, idx) => (
            <TechItem key={skill.name} skill={skill} index={idx} />
          ))}
        </div>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="h-px w-full origin-center bg-gradient-to-r from-transparent via-zinc-800 to-transparent"
        />
      </div>
    </section>
  );
}
