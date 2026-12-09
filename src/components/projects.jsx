"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bot,
  Code2,
  Database,
  ExternalLink,
  FileText,
  GitBranch,
  Github,
} from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "DBAssist: Self-Correcting SQL Agent",
    category: "LangGraph Agent",
    description:
      "Built a LangGraph agent that converts natural-language questions into safe, read-only PostgreSQL queries with schema retrieval, SQL validation guardrails, a self-correction loop using database error messages, and persistent conversation state running locally on Ollama.",
    icon: Database,
    gradient: "from-zinc-800/60 via-zinc-900/80 to-black",
    technologies: ["Python", "LangGraph", "Ollama", "Qwen3", "PostgreSQL"],
    liveUrl: null,
    githubUrl: "https://github.com/vaibhav-09dev/DB_assist",
  },
  {
    title: "GitChat: Repository Q&A Engine",
    category: "Full-Stack RAG",
    description:
      "Developed a full-stack RAG application that answers natural-language questions about any GitHub repository by chunking and embedding source code into Pinecone and generating answers grounded in the retrieved code context.",
    icon: GitBranch,
    gradient: "from-zinc-800/50 via-neutral-900/80 to-black",
    technologies: ["Next.js", "Python", "LLMs", "RAG", "Pinecone"],
    liveUrl: null,
    githubUrl: "https://github.com/vaibhav-09dev/Github_chat",
  },
  {
    title: "Obsidian CRAG: Corrective RAG & Email Assistant",
    category: "Corrective RAG",
    description:
      "Built a Corrective RAG system over uploaded Obsidian notes with a retrieval-correction step that checks relevance before answering, exposed via FastAPI with an AI email generator that drafts messages from the user's own notes.",
    icon: FileText,
    gradient: "from-neutral-800/50 via-zinc-900/80 to-black",
    technologies: ["Python", "FastAPI", "Pinecone"],
    liveUrl: null,
    githubUrl: "https://github.com/vaibhav-09dev/Obsidian_CRag",
  },
  {
    title: "SnipZ — Developer Snippet Platform",
    category: "Full-Stack Product",
    description:
      "Sleek platform for saving, organizing, and sharing reusable code snippets. Built for developer speed with search, collection management, and cloud persistence.",
    image: "/pr1.jpg",
    icon: Code2,
    gradient: "from-zinc-800/50 via-zinc-900/80 to-black",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    liveUrl: "https://snip-z-vaibhav0dev-five.vercel.app/",
    githubUrl: null,
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
         
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            AI Systems &amp;{" "}
            <span className="bg-gradient-to-b from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-zinc-400 sm:text-base">
            Production-oriented AI architectures, retrieval engines, and
            developer products.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -6 }}
              >
                <Card className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/75 backdrop-blur-md transition duration-300 hover:border-zinc-600">
                  <div className="relative h-48 w-full overflow-hidden border-b border-zinc-800/80">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={600}
                        height={300}
                        className="h-full w-full object-cover grayscale-[20%] transition-transform duration-500 group-hover:scale-105 group-hover:grayscale-0"
                      />
                    ) : (
                      <div
                        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${project.gradient} p-6`}
                      >
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-700 bg-zinc-950/90 text-zinc-200 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:border-zinc-500">
                          <Icon className="h-7 w-7" />
                        </div>
                        <span className="mt-3 font-mono text-xs uppercase tracking-widest text-zinc-400">
                          {project.category}
                        </span>
                      </div>
                    )}
                    <span className="absolute top-3 right-3 rounded-full border border-zinc-700 bg-zinc-950/85 px-3 py-1 font-mono text-[11px] text-zinc-300 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  <CardHeader className="pb-2">
                    <CardTitle className="text-xl font-semibold text-zinc-100">
                      {project.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col justify-between space-y-5">
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {project.description}
                    </p>

                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="border border-zinc-800 bg-zinc-900/90 font-mono text-xs font-normal text-zinc-300"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      {(project.liveUrl || project.githubUrl) && (
                        <div className="flex gap-3 pt-1">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Button
                                size="sm"
                                className="rounded-full bg-white text-black hover:bg-zinc-200"
                              >
                                <ExternalLink className="mr-2 h-3.5 w-3.5" />
                                Live Demo
                              </Button>
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Button
                                size="sm"
                                variant="outline"
                                className="rounded-full border-zinc-700 bg-zinc-900/60 text-zinc-300 hover:border-zinc-500 hover:text-white"
                              >
                                <Github className="mr-2 h-3.5 w-3.5" />
                                Code
                              </Button>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
