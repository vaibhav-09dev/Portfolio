"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
import { Mail, MessageSquare, Send } from "lucide-react";

export function Contact() {
  const [user, setUser] = useState({
    Name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user.Name || !user.email || !user.message) {
      toast.error("Please fill in all fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("/api/ConsumerData", user);
      toast.success(res.data?.message || "Thanks for connecting.");
      setUser({ Name: "", email: "", message: "" });
      await axios.get("/api/Sendmail").catch(() => null);
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Unable to send message right now."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        theme="dark"
      />
      <section id="contact" className="relative py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Let&apos;s Build{" "}
              <span className="bg-gradient-to-b from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
                Intelligent Systems
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-zinc-400 sm:text-base">
              Looking for an AI Engineer to architect LLM workflows, RAG
              pipelines, or full-stack AI products? Reach out directly.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true, amount: 0.15 }}
            className="rounded-2xl border border-zinc-800/80 bg-zinc-950/75 p-6 backdrop-blur-xl sm:p-10"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              viewport={{ once: true }}
              className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/80 pb-6"
            >
              <a
                href="mailto:vabhsingh@gmail.com"
                className="inline-flex items-center gap-3 text-sm font-medium text-zinc-200 transition hover:text-white sm:text-base"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 text-zinc-200">
                  <Mail className="h-4 w-4" />
                </span>
                vabhsingh@gmail.com
              </a>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="https://wa.me/919650234386?text=Hello%20Vaibhav"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-200 transition hover:border-zinc-500 hover:text-white"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Chat on WhatsApp
              </motion.a>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28 }}
              viewport={{ once: true }}
              className="space-y-4"
              onSubmit={handleSubmit}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  value={user.Name}
                  onChange={(e) => setUser({ ...user, Name: e.target.value })}
                  placeholder="Your Full Name"
                  className="h-12 w-full rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none transition-colors"
                />
                <input
                  type="email"
                  value={user.email}
                  onChange={(e) => setUser({ ...user, email: e.target.value })}
                  placeholder="Your Email Address"
                  className="h-12 w-full rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none transition-colors"
                />
              </div>
              <textarea
                placeholder="Tell me about your project, role, or idea..."
                value={user.message}
                onChange={(e) => setUser({ ...user, message: e.target.value })}
                rows={5}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white text-sm font-semibold text-black shadow-lg shadow-white/5 transition hover:bg-zinc-200 disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
                <Send className="h-4 w-4" />
              </motion.button>
            </motion.form>
          </motion.div>
        </div>
      </section>
    </>
  );
}
