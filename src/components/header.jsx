"use client";

import React, { useState } from "react";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { Sparkles, MessageSquare } from "lucide-react";

export function Header() {
  const navItems = [
    { name: "About", link: "#about" },
    { name: "Experience", link: "#experience" },
    { name: "AI Stack", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 md:pt-2">
      <Navbar className="top-2">
        {/* Desktop Navigation */}
        <NavBody className="border border-zinc-800/80 bg-zinc-950/80 backdrop-blur-xl">
          <a
            href="#home"
            className="relative z-20 flex items-center gap-2.5 px-2 py-1 text-sm font-semibold text-zinc-100"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-100">
             <img src="/logo.png" alt="" />
            </span>
            
          </a>

          <NavItems
            items={navItems}
            className="text-sm font-medium text-zinc-400 hover:text-white"
          />

          <div className="relative z-20 flex items-center gap-3">
            <a
              href="https://wa.me/919650234386?text=Hello%20Vaibhav"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-white px-4 py-1.5 text-xs font-semibold text-black transition hover:bg-zinc-200"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Let&apos;s Talk
            </a>
          </div>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav className="rounded-2xl border border-zinc-800/80 bg-zinc-950/85 px-4 backdrop-blur-xl">
          <MobileNavHeader>
            <a
              href="#home"
              className="flex items-center gap-2 text-sm font-semibold text-zinc-100"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-100">
                
              </span>
              <span className="font-mono tracking-tight">
                vaibhav<span className="text-zinc-400">.ai</span>
              </span>
            </a>
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
            className="border border-zinc-800 bg-zinc-950/95 backdrop-blur-xl"
          >
            {navItems.map((item, idx) => (
              <a
                key={`mobile-link-${idx}`}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition hover:bg-zinc-900 hover:text-white"
              >
                {item.name}
              </a>
            ))}
            <a
              href="https://wa.me/919650234386?text=Hello%20Vaibhav"
              target="_blank"
              rel="noreferrer noopener"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-zinc-200"
            >
              <MessageSquare className="h-4 w-4" />
              Let&apos;s Talk
            </a>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </header>
  );
}
