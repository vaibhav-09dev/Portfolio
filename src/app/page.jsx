"use client";

import React from "react";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-black text-zinc-100">
      {/* Persistent Monochrome Dotted Glow Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <DottedGlowBackground
          className="pointer-events-none"
          opacity={0.85}
          gap={16}
          radius={1.4}
          color="rgba(161, 161, 170, 0.22)"
          darkColor="rgba(161, 161, 170, 0.24)"
          glowColor="rgba(244, 244, 245, 0.78)"
          darkGlowColor="rgba(244, 244, 245, 0.78)"
          backgroundOpacity={0.35}
          speedMin={0.25}
          speedMax={1.25}
          speedScale={1}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_55%)]" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <footer className="border-t border-zinc-800/80 bg-zinc-950/70 py-8 text-center backdrop-blur-md">
          <p className="font-mono text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} Vaibhav Singh &bull; AI Engineer
          </p>
        </footer>
      </div>
    </div>
  );
}
