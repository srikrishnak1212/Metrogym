"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, Dumbbell, Sparkles } from "lucide-react";
import Image from "next/image";

interface Quote {
  content: string;
  author: string;
}

const FALLBACK_QUOTES: Quote[] = [
  { content: "Your body can stand almost anything. It's your mind that you have to convince.", author: "Unknown" },
  { content: "The only place where success comes before work is in the dictionary.", author: "Vidal Sassoon" },
  { content: "The pain you feel today will be the strength you feel tomorrow.", author: "Arnold Schwarzenegger" },
  { content: "What hurts today makes you stronger tomorrow.", author: "Jay Cutler" },
  { content: "Success isn't always about greatness. It's about consistency.", author: "Dwayne Johnson" },
  { content: "Gold medals aren't really made of gold. They're made of sweat, determination, and guts.", author: "Dan Gable" },
];

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const QUICK_PROMPTS = [
  "Best plan for weight loss?",
  "What's your timing?",
  "Do you have personal trainers?",
];

export default function AIAssistant() {
  // Quote widget states
  const [quote, setQuote] = useState<Quote>(FALLBACK_QUOTES[0]);
  const [quoteIdx, setQuoteIdx] = useState(0);

  // Chat panel states
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Hello! I am your AI Coach at Metro Fitness Kovilpalayam. Ask me anything about our workouts, pricing, certified trainers, or location details! Let's build your best version.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // 1. Quote Widget Daily/Auto-rotation Engine
  useEffect(() => {
    // Fetch a fresh quote on load
    const fetchQuote = async () => {
      try {
        const res = await fetch("https://api.quotable.io/random?tags=motivational", {
          signal: AbortSignal.timeout(3000), // Timeout after 3s to prevent hanging
        });
        if (res.ok) {
          const data = await res.json();
          setQuote({ content: data.content, author: data.author });
        }
      } catch (err) {
        // Silently catch and use fallback
        console.log("Quotable API failed, utilizing fallback pool.");
      }
    };
    fetchQuote();

    // Auto rotate every 8 seconds
    const interval = setInterval(() => {
      setQuoteIdx((prev) => {
        const nextIdx = (prev + 1) % FALLBACK_QUOTES.length;
        setQuote(FALLBACK_QUOTES[nextIdx]);
        return nextIdx;
      });
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  // 2. Chat Scroll-to-bottom Hook
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  // 3. Send Message Action
  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = { role: "user", content: textToSend };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [...prev, { role: "assistant", content: data.content }]);
      } else {
        throw new Error("Chat response failed");
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I'm having trouble connecting right now. Please message our team directly on WhatsApp (+91 99442 55210) for immediate help!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* SECTION 10 WIDGET - Daily Motivation Quote Banner */}
      <section className="relative py-20 bg-[#080808] border-b border-white/5 select-none overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center opacity-[0.05] blur-sm pointer-events-none" />
        <div className="absolute inset-0 bg-black/60 z-0" />

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <span className="text-[10px] font-black text-primary tracking-[0.4em] uppercase block mb-6">
            DAILY MOTIVATION
          </span>

          <AnimatePresence mode="wait">
            <motion.div
              key={quote.content}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <h3 className="font-body text-xl md:text-3xl italic font-semibold text-white/95 leading-relaxed relative px-8">
                <span className="absolute top-0 left-0 text-primary font-display text-5xl md:text-7xl opacity-40 select-none">
                  &ldquo;
                </span>
                {quote.content}
                <span className="absolute bottom-0 right-0 text-primary font-display text-5xl md:text-7xl opacity-40 select-none translate-y-3">
                  &rdquo;
                </span>
              </h3>
              <p className="font-body text-xs md:text-sm text-gold tracking-widest uppercase font-bold">
                &mdash; {quote.author}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Floating Bottom-Left AI Trainer Trigger Button */}
      <div className="fixed bottom-6 left-6 z-[49]">
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="relative px-4 py-3.5 bg-primary text-white font-display text-sm tracking-widest rounded-full shadow-[0_4px_20px_rgba(232,0,14,0.4)] hover:shadow-[0_4px_30px_rgba(232,0,14,0.7)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer group"
        >
          <span className="absolute inset-0 rounded-full bg-primary animate-pulse-ring" />
          <Bot className="w-5 h-5 relative z-10 animate-bounce" />
          <span className="relative z-10 hidden sm:inline">ASK AI TRAINER</span>
        </button>
      </div>

      {/* Floating Chat Panel overlay */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 350, damping: 26 }}
            className="fixed bottom-24 left-6 z-[50] w-[340px] md:w-[380px] h-[480px] rounded-2xl border border-primary/20 bg-black/95 shadow-red-glow overflow-hidden flex flex-col justify-between backdrop-blur-xl"
          >
            {/* Header */}
            <div className="p-4 bg-primary/10 border-b border-primary/20 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="p-2 bg-primary rounded-full text-white">
                  <Bot className="w-4 h-4" />
                </span>
                <div>
                  <h4 className="font-display text-lg text-white tracking-wider leading-none">
                    METRO FITNESS COACH
                  </h4>
                  <span className="text-[9px] text-green-500 font-bold tracking-widest uppercase flex items-center gap-1 mt-1 select-none">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" /> ONLINE
                  </span>
                </div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Body */}
            <div
              ref={scrollRef}
              className="flex-1 p-4 overflow-y-auto space-y-4 no-scrollbar bg-black/40"
            >
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-xl text-xs md:text-sm font-body leading-relaxed ${
                      m.role === "user"
                        ? "bg-primary text-white rounded-br-none"
                        : "bg-glass border border-white/10 text-white/80 rounded-bl-none"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-glass border border-white/10 p-3 rounded-xl rounded-bl-none flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
            </div>

            {/* Suggestions & Input Footer */}
            <div className="p-4 border-t border-white/5 bg-black/20 space-y-3">
              {/* Quick Prompts */}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((qp) => (
                    <button
                      key={qp}
                      onClick={() => handleSendMessage(qp)}
                      className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-white/60 hover:text-white hover:border-primary transition-colors cursor-pointer"
                    >
                      {qp}
                    </button>
                  ))}
                </div>
              )}

              {/* Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(input);
                }}
                className="flex gap-2"
              >
                <label htmlFor="ai-chat-input" className="sr-only">Ask the AI trainer</label>
                <input
                  id="ai-chat-input"
                  name="message"
                  type="text"
                  placeholder="Ask about plan, timing, workouts..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 bg-glass border border-white/10 rounded-lg px-3 py-2 text-xs md:text-sm text-white focus:outline-none focus:border-primary placeholder:text-white/30"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="p-2.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
