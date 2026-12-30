"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Music,
  ExternalLink,
} from "lucide-react";

const quotes = [
  {
    text: "Code aisa likho jo kal khud padho toh smile aaye, sirf bugs nahi.",
    author: "VIVEK_MINDSET // 01",
  },
  {
    text: "Logic pehle, syntax baad mein — great engineering starts with clarity.",
    author: "VIVEK_MINDSET // 02",
  },
  {
    text: "AI tools sabke paas hain, par real edge problem-solving aur execution mein hai.",
    author: "VIVEK_MINDSET // 03",
  },
  {
    text: "Ship fast, break things, learn faster — perfection se zyada consistency matter karti hai.",
    author: "VIVEK_MINDSET // 04",
  },
  {
    text: "Har bug ek lesson hai; bas patience aur curiosity barkarar rakho.",
    author: "VIVEK_MINDSET // 05",
  },
];

const tracks = [
  {
    title: "Faasle",
    artist: "Kaavish · Safar Aur Syllabus",
    accent: "from-rose-500 to-amber-500",
    initials: "FK",
    videoId: "9sekgEXGm-E",
    url: "https://music.youtube.com/watch?v=9sekgEXGm-E",
  },
  {
    title: "Happier Than Ever",
    artist: "Billie Eilish",
    accent: "from-amber-400 to-orange-500",
    initials: "BE",
    videoId: "5GJWxDKyk3A",
    url: "https://music.youtube.com/watch?v=5GJWxDKyk3A",
  },
  {
    title: "Born To Die",
    artist: "Lana Del Rey",
    accent: "from-sky-400 to-indigo-500",
    initials: "LD",
    videoId: "Bag1gUxuU0g",
    url: "https://music.youtube.com/watch?v=Bag1gUxuU0g",
  },
  {
    title: "Anti-Hero",
    artist: "Taylor Swift",
    accent: "from-cyan-400 to-blue-500",
    initials: "TS",
    videoId: "b1kbLwvqugk",
    url: "https://music.youtube.com/watch?v=b1kbLwvqugk",
  },
  {
    title: "Softly",
    artist: "Karan Aujla",
    accent: "from-purple-500 to-pink-500",
    initials: "KA",
    videoId: "cWMxCE2HTag",
    url: "https://music.youtube.com/watch?v=cWMxCE2HTag",
  },
  {
    title: "I miss you, I'm sorry",
    artist: "Gracie Abrams",
    accent: "from-emerald-400 to-teal-500",
    initials: "GA",
    videoId: "nijx6Np0o40",
    url: "https://music.youtube.com/watch?v=nijx6Np0o40",
  },
  {
    title: "Kashish",
    artist: "Ashish Bhatia",
    accent: "from-amber-500 to-rose-500",
    initials: "KS",
    videoId: "nwXAkF8OFCc",
    url: "https://music.youtube.com/watch?v=nwXAkF8OFCc",
  },
  {
    title: "I Met Her Again",
    artist: "Maan Panu & tav",
    accent: "from-emerald-500 to-sky-500",
    initials: "IM",
    videoId: "Glhmg77LfAo",
    url: "https://music.youtube.com/watch?v=Glhmg77LfAo",
  },
];

export default function InspirationAndMusic() {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [trackIdx, setTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const prevQuote = () => setQuoteIdx((i) => (i - 1 + quotes.length) % quotes.length);
  const nextQuote = () => setQuoteIdx((i) => (i + 1) % quotes.length);

  const prevTrack = () => setTrackIdx((i) => (i - 1 + tracks.length) % tracks.length);
  const nextTrack = () => setTrackIdx((i) => (i + 1) % tracks.length);

  const currentQuote = quotes[quoteIdx];
  const currentTrack = tracks[trackIdx];

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-3"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-[11px] font-mono text-indigo-300 tracking-widest">
          <Sparkles className="w-3 h-3 text-indigo-400" />
          <span>MINDSET &amp; MUSIC</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-mono font-bold text-white tracking-tight">
          Thoughts &amp;{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-sky-400 bg-clip-text text-transparent">
            Coding Playlist
          </span>
        </h2>
      </motion.div>

      {/* Quote Carousel — Editorial Floating Layout (No Square Box) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="relative max-w-3xl mx-auto px-4 sm:px-8 py-6"
      >
        {/* Top Pill Tags */}
        <div className="flex items-center justify-center gap-3 text-[10px] font-mono tracking-wider mb-6">
          <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300">
            ✎ THOUGHT_STREAM
          </span>
          <span className="px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-300">
            HINGLISH_MODE ✦
          </span>
        </div>

        {/* Quote Content with Left Glowing Accent Bar */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-indigo-500/70 min-h-[100px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={quoteIdx}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <p className="text-xl sm:text-2xl font-mono text-slate-100 leading-relaxed">
                &ldquo;{currentQuote.text}&rdquo;
              </p>
              <div className="text-xs font-mono tracking-[0.2em] text-indigo-300/80">
                — {currentQuote.author}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Floating Pill Controls */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={prevQuote}
            aria-label="Previous quote"
            className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-indigo-500/20 hover:border-indigo-400 flex items-center justify-center text-slate-300 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
            {quotes.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setQuoteIdx(idx)}
                aria-label={`Go to quote ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === quoteIdx ? "w-5 bg-sky-400" : "w-1.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextQuote}
            aria-label="Next quote"
            className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-indigo-500/20 hover:border-indigo-400 flex items-center justify-center text-slate-300 transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      {/* Floating Capsule / Vinyl-Disc Music Player */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="max-w-xl mx-auto space-y-3"
      >
        {/* Main Capsule Pill */}
        <div className="px-4 py-3 rounded-full border border-emerald-500/25 bg-[#121212]/90 backdrop-blur-xl shadow-[0_15px_40px_rgba(29,185,84,0.14)] flex items-center justify-between gap-4">
          {/* Spinning Vinyl Disc + Track Info */}
          <div className="flex items-center gap-3.5 min-w-0">
            <div
              className={`relative w-12 h-12 rounded-full bg-gradient-to-br ${currentTrack.accent} overflow-hidden flex items-center justify-center shadow-lg shrink-0 ${
                isPlaying ? "animate-spin" : ""
              }`}
              style={{ animationDuration: "6s" }}
            >
              <img
                src={`https://img.youtube.com/vi/${currentTrack.videoId}/hqdefault.jpg`}
                alt={currentTrack.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute w-3 h-3 rounded-full bg-[#121212] border border-white/40" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-white truncate flex items-center gap-2">
                <span>{currentTrack.title}</span>
                {isPlaying && (
                  <span className="flex items-end gap-0.5 h-3">
                    <span className="w-0.5 h-2 bg-[#1DB954] animate-pulse" />
                    <span className="w-0.5 h-3 bg-[#1DB954] animate-pulse" />
                    <span className="w-0.5 h-1.5 bg-[#1DB954] animate-pulse" />
                  </span>
                )}
              </div>
              <div className="text-xs text-neutral-400 truncate">{currentTrack.artist}</div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={prevTrack}
              aria-label="Previous track"
              className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-neutral-300 hover:text-white transition-all"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? "Pause" : "Play"}
              className="w-10 h-10 rounded-full bg-[#1DB954] hover:bg-[#1ed760] hover:scale-105 flex items-center justify-center text-black shadow-[0_0_20px_rgba(29,185,84,0.45)] transition-all"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 ml-0.5 fill-current" />}
            </button>
            <button
              onClick={nextTrack}
              aria-label="Next track"
              className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-neutral-300 hover:text-white transition-all"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Floating Track Pills & Listen Link */}
        <div className="flex items-center justify-between gap-2 px-2">
          <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
            {tracks.map((t, idx) => (
              <button
                key={t.title}
                onClick={() => {
                  setTrackIdx(idx);
                  setIsPlaying(true);
                }}
                title={`${t.title} — ${t.artist}`}
                className={`w-7 h-7 rounded-full overflow-hidden bg-gradient-to-br ${t.accent} flex items-center justify-center transition-all shrink-0 ${
                  idx === trackIdx
                    ? "ring-2 ring-[#1DB954] scale-110"
                    : "opacity-60 hover:opacity-95"
                }`}
              >
                <img
                  src={`https://img.youtube.com/vi/${t.videoId}/default.jpg`}
                  alt={t.title}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          <a
            href={currentTrack.url}
            target="_blank"
            rel="noopener noreferrer"
            title="Open in YouTube Music"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 bg-white/5 hover:border-[#1DB954]/60 hover:text-[#1DB954] text-neutral-300 text-[11px] font-mono transition-all shrink-0"
          >
            <Music className="w-3 h-3 text-[#1DB954]" />
            <span>Listen</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Visible Mini YouTube Player when playing (required by browser autoplay policies) */}
        {isPlaying && (
          <div className="rounded-2xl overflow-hidden border border-emerald-500/25 bg-black shadow-lg">
            <iframe
              key={currentTrack.videoId}
              src={`https://www.youtube.com/embed/${currentTrack.videoId}?autoplay=1`}
              title={currentTrack.title}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="w-full h-[180px]"
            />
          </div>
        )}
      </motion.div>
    </section>
  );
}
