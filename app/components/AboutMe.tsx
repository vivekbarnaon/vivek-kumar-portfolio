"use client";

import React from "react";
import { motion } from "framer-motion";
import { User, Sparkles, Terminal, Rocket } from "lucide-react";

export default function AboutMe() {
  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 mb-2">
          <User className="w-3.5 h-3.5" />
          <span>MODULE // 01.ABOUT_ME</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-mono font-bold text-white tracking-tight flex items-center gap-3">
              About Me
              <span className="text-xs font-normal text-indigo-300 border border-indigo-500/30 px-2.5 py-0.5 rounded-full bg-indigo-500/10">
                BIO_PROFILE
              </span>
            </h2>
            <p className="text-sm text-slate-400 font-mono mt-1">
              AI &amp; ML undergraduate passionate about building scalable software and intelligent systems.
            </p>
          </div>
          <div className="text-xs font-mono text-slate-400">[ WHO_I_AM ]</div>
        </div>
      </motion.div>

      {/* Main About Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="relative p-6 sm:p-8 rounded-2xl border border-white/10 bg-[#0f1018]/90 backdrop-blur-md shadow-[0_20px_50px_rgba(99,102,241,0.12)]"
      >
        {/* Corner Reticle Brackets */}
        <span className="pointer-events-none absolute -top-[1px] -left-[1px] h-4 w-4 border-t-2 border-l-2 border-indigo-400 rounded-tl-sm" />
        <span className="pointer-events-none absolute -top-[1px] -right-[1px] h-4 w-4 border-t-2 border-r-2 border-sky-400 rounded-tr-sm" />
        <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] h-4 w-4 border-b-2 border-l-2 border-sky-400 rounded-bl-sm" />
        <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-4 w-4 border-b-2 border-r-2 border-amber-400 rounded-br-sm" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4 font-mono text-sm text-slate-300 leading-relaxed">
            <p>
              I&apos;m <span className="text-white font-semibold">Vivek Kumar</span>, a B.Tech student in{" "}
              <span className="text-indigo-300">Artificial Intelligence &amp; Machine Learning</span> at Heritage Institute of Technology (2023–2027).
            </p>
            <p className="text-slate-400">
              I bridge research-grade numerical &amp; ML modeling with production full-stack engineering — from{" "}
              <span className="text-sky-300">IIT Madras</span> numerical optimization research to{" "}
              <span className="text-sky-300">Jabzs Gaming Studio</span> real-time multiplayer backends.
            </p>
          </div>

          <div className="lg:col-span-4 grid grid-cols-1 gap-3 font-mono text-xs">
            <div className="p-3.5 rounded-xl bg-[#13141f] border border-white/10 flex items-center gap-3">
              <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
              <div>
                <div className="text-slate-400 text-[10px]">SPECIALTY</div>
                <div className="text-white font-semibold">GenAI &amp; Full-Stack</div>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#13141f] border border-white/10 flex items-center gap-3">
              <Terminal className="w-4 h-4 text-sky-400 shrink-0" />
              <div>
                <div className="text-slate-400 text-[10px]">ENGINEERING</div>
                <div className="text-white font-semibold">Low-Latency Systems</div>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#13141f] border border-white/10 flex items-center gap-3">
              <Rocket className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <div className="text-slate-400 text-[10px]">AVAILABILITY</div>
                <div className="text-emerald-400 font-semibold">Open to Internships &amp; Roles</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
