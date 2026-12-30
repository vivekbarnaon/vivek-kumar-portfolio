"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, X, Minus, Maximize2, Minimize2, BotMessageSquare } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
}

const SUGGESTIONS = [
  "Who is Vivek?",
  "Top Projects",
  "IIT Madras & Jabzs",
  "Skills & Tech Stack",
  "How to Contact?",
];

export default function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hey! I'm VIVEK_AI. Ask me anything about Vivek's projects, internships, skills, or resume!",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, isOpen, isMinimized]);

  const sendMessage = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    const userMsg: ChatMessage = { role: "user", text: query };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const res = await fetch("https://vivek-kumar-portfolio.onrender.com/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          history: messages.slice(-6),
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply || data.error || "Something went wrong.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Network error. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ duration: 0.25 }}
            className={`relative mb-3 rounded-2xl border border-indigo-500/40 bg-[#0b0c14]/95 backdrop-blur-xl shadow-[0_20px_60px_rgba(99,102,241,0.28)] flex flex-col overflow-hidden transition-all duration-300 ${
              isMaximized
                ? "w-[92vw] sm:w-[540px] h-[75vh]"
                : isMinimized
                ? "w-[320px] h-[54px]"
                : "w-[340px] sm:w-[380px] h-[480px]"
            }`}
          >
            {/* Gaming-HUD Corner Brackets */}
            <span className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-indigo-400" />
            <span className="pointer-events-none absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-sky-400" />
            <span className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-sky-400" />
            <span className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-amber-400" />

            {/* HUD Header */}
            <div className="px-4 py-3 border-b border-white/10 bg-gradient-to-r from-indigo-500/15 via-transparent to-sky-500/10 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-indigo-300" />
                </div>
                <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                  <span>Assistant</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                </div>
              </div>

              {/* Minimize / Maximize / Close */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => {
                    setIsMinimized((m) => !m);
                    if (isMaximized) setIsMaximized(false);
                  }}
                  title="Minimize"
                  className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    setIsMaximized((m) => !m);
                    if (isMinimized) setIsMinimized(false);
                  }}
                  title={isMaximized ? "Restore" : "Maximize"}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                >
                  {isMaximized ? (
                    <Minimize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  title="Close"
                  className="p-1.5 rounded-lg hover:bg-rose-500/20 text-slate-300 hover:text-rose-300 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages */}
                <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 text-xs sm:text-sm">
                  {messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] px-3.5 py-2.5 rounded-xl leading-relaxed whitespace-pre-wrap ${
                          msg.role === "user"
                            ? "bg-indigo-600 text-white rounded-br-sm"
                            : "bg-[#151726] border border-white/10 text-slate-200 rounded-bl-sm"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className="flex justify-start">
                      <div className="px-3.5 py-2 rounded-xl bg-[#151726] border border-white/10 text-indigo-300 text-xs font-mono animate-pulse">
                        Thinking...
                      </div>
                    </div>
                  )}
                </div>

                {/* Suggested Key Points */}
                <div className="px-3 py-2 border-t border-white/5 flex items-center gap-1.5 overflow-x-auto shrink-0">
                  {SUGGESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => sendMessage(q)}
                      className="px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 hover:border-indigo-400 text-[10px] font-mono text-indigo-300 whitespace-nowrap transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>

                {/* Input Bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage();
                  }}
                  className="p-3 border-t border-white/10 bg-[#0f101a] flex items-center gap-2 shrink-0"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about Vivek..."
                    className="flex-1 bg-[#161826] border border-white/10 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-white placeholder:text-slate-500 outline-none"
                  />
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Corner Circle Launcher */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          setIsOpen((o) => !o);
          setIsMinimized(false);
        }}
        aria-label="Toggle AI Assistant"
        className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-indigo-600 via-purple-600 to-sky-500 p-[2px] shadow-[0_0_25px_rgba(99,102,241,0.5)]"
      >
        <div className="w-full h-full rounded-full bg-[#0c0d16] flex items-center justify-center text-white">
          {isOpen ? <X className="w-5 h-5" /> : <BotMessageSquare className="w-6 h-6 text-indigo-300" />}
        </div>
        <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#0c0d16] animate-pulse" />
      </motion.button>
    </div>
  );
}
