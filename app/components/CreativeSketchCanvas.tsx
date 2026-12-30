"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";

export default function CreativeSketchCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({ x: -y * 6, y: x * 6 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
      className="relative w-full max-w-[460px] aspect-square mx-auto flex items-center justify-center p-5 rounded-2xl border border-white/10 bg-[#13141f]/80 backdrop-blur-md sketch-border shadow-[0_20px_50px_rgba(99,102,241,0.16)] transition-transform duration-200 ease-out group transform-gpu"
    >
      <div className="sketch-tape" />

      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-tr from-indigo-500/15 via-transparent to-sky-400/15 opacity-70 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

      {/* Corner HUD tags */}
      <div className="absolute top-3 left-4 text-[10px] text-indigo-400/80 font-mono select-none tracking-wider">
        ✎ [PORTRAIT_#01]
      </div>
      <div className="absolute top-3 right-4 text-[10px] text-sky-400/80 font-mono select-none tracking-wider">
        UI_FRAME ✦
      </div>
      <div className="absolute bottom-3 left-4 text-[10px] text-slate-400/70 font-mono select-none tracking-wider">
        + VIVEK_KUMAR
      </div>
      <div className="absolute bottom-3 right-4 flex items-center gap-1.5 text-[10px] text-emerald-400/80 font-mono select-none tracking-wider">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
        ONLINE
      </div>

      {/* Inner Unique UI Frame */}
      <div className="relative w-full h-full my-3 rounded-xl p-[2px] bg-gradient-to-br from-indigo-500/50 via-sky-400/30 to-amber-400/40 shadow-[inset_0_0_20px_rgba(99,102,241,0.2)]">
        {/* Corner Reticle Brackets */}
        <span className="pointer-events-none absolute -top-1.5 -left-1.5 h-4 w-4 border-t-2 border-l-2 border-indigo-400 rounded-tl-sm" />
        <span className="pointer-events-none absolute -top-1.5 -right-1.5 h-4 w-4 border-t-2 border-r-2 border-sky-400 rounded-tr-sm" />
        <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-4 w-4 border-b-2 border-l-2 border-sky-400 rounded-bl-sm" />
        <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-4 w-4 border-b-2 border-r-2 border-amber-400 rounded-br-sm" />

        <div className="relative w-full h-full rounded-[10px] overflow-hidden bg-[#0c0d14]">
          <Image
            src="/mypic.png"
            alt="Vivek Kumar"
            fill
            priority
            sizes="(max-width: 768px) 90vw, 420px"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />

          {/* Subtle Blueprint Grid & Vignette Overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(129,140,248,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(129,140,248,0.25) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0d14]/80 via-transparent to-[#0c0d14]/20" />

          {/* Bottom-left Floating Identity Chip */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-2 rounded-lg bg-[#13141f]/80 backdrop-blur-md border border-white/10">
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-indigo-300/80 uppercase tracking-widest">
                AI &amp; Full-Stack
              </span>
              <span className="text-xs font-mono text-white/90 font-medium">
                Vivek Kumar
              </span>
            </div>
            <span className="px-2 py-0.5 text-[10px] font-mono rounded border border-sky-400/30 bg-sky-400/10 text-sky-300">
              GEN_AI
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
