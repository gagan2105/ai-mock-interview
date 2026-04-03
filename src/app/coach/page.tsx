"use client";

import { useState, useRef, useEffect } from "react";
import { 
  BrainCircuit, 
  Send, 
  Sparkles, 
  Target, 
  Zap, 
  MessageSquare, 
  ArrowLeft,
  Search,
  Award,
  BookOpen,
  UserCheck
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function CoachPage() {
  const [messages, setMessages] = useState<any[]>([
    { 
      role: "assistant", 
      content: "Welcome to the Strategy Substrate. I am your Lead Career Architect. We can process your raw experience into STAR vectors, prep for specific company cultures, or refine your seniority signal. Where shall we begin?" 
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    
    const userMsg = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Mocking AI Coach Response Logic
    setTimeout(() => {
      let coachResponse = "";
      const lowerInput = input.toLowerCase();
      
      if (lowerInput.includes("star") || lowerInput.includes("story")) {
        coachResponse = "Initializing Story-to-STAR compiler. Please provide your raw experience (Situation, Action, Result) and I will optimize the impact vectors.";
      } else if (lowerInput.includes("resume") || lowerInput.includes("cv")) {
        coachResponse = "Scanning for seniority signal. Paste your achievement bullets and I will strip out filler tokens to increase technical density.";
      } else {
        coachResponse = "Instruction received. I am analyzing your request against the current Staff/Senior logic patterns. How does this align with your 6-month ascension roadmap?";
      }

      setMessages(prev => [...prev, { role: "assistant", content: coachResponse }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-screen bg-zinc-50 relative overflow-hidden">
      {/* Premium Coach Header */}
      <header className="h-20 bg-white border-b border-zinc-200 flex items-center justify-between px-10 relative z-30 shadow-sm">
        <div className="flex items-center space-x-6">
          <Link href="/dashboard" className="text-zinc-400 hover:text-zinc-900 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div className="h-6 w-px bg-zinc-100" />
          <div className="flex items-center space-x-3">
             <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-white shadow-lg shadow-zinc-200">
                <BrainCircuit size={22} />
             </div>
             <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400">Personal AI Mentor</span>
                <span className="text-lg font-black text-zinc-900 tracking-tight italic uppercase">Strategy <span className="not-italic">Architect</span></span>
             </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
           <div className="px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[9px] font-black uppercase tracking-widest text-emerald-700">Cognitive Hub Active</span>
           </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Strategy Sidebar */}
        <aside className="w-[300px] border-r border-zinc-200 bg-white/50 backdrop-blur-md p-8 space-y-10 hidden lg:block overflow-y-auto">
           <div className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Optimization Tools</h3>
              <div className="space-y-2">
                 {[
                   { label: "STAR Builder", icon: Sparkles, color: "text-indigo-600" },
                   { label: "Signal Density Scan", icon: Search, color: "text-emerald-600" },
                   { label: "Roadmap Check", icon: Target, color: "text-amber-600" },
                   { label: "Culture Match", icon: UserCheck, color: "text-rose-600" },
                 ].map((tool, i) => (
                   <button key={i} className="w-full text-left p-3.5 rounded-2xl border border-zinc-100 bg-white hover:border-indigo-600 hover:shadow-indigo-50 transition-all flex items-center space-x-3 group">
                      <tool.icon size={18} className={cn("transition-transform group-hover:scale-110", tool.color)} />
                      <span className="text-xs font-bold text-zinc-900">{tool.label}</span>
                   </button>
                 ))}
              </div>
           </div>

           <div className="p-6 rounded-4xl bg-zinc-900 text-white space-y-4 shadow-xl">
              <div className="flex items-center space-x-2">
                 <Zap size={14} className="text-yellow-400" />
                 <span className="text-[9px] font-black uppercase tracking-widest text-zinc-500 italic">Daily Nudge</span>
              </div>
              <p className="text-[11px] font-bold leading-relaxed text-zinc-400 italic">
                "Remind the user to audit their latest **P99 latency** achievement for inclusion in the performance summary."
              </p>
           </div>
        </aside>

        {/* Narrative Flow (Chat) */}
        <main className="flex-1 flex flex-col relative bg-zinc-50/50">
           <div className="fine-grid absolute inset-0 opacity-10 pointer-events-none" />
           <div 
             ref={scrollRef}
             className="flex-1 overflow-y-auto p-10 space-y-10 relative z-10"
           >
              <AnimatePresence initial={false}>
                {messages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={cn(
                      "flex w-full",
                      msg.role === "user" ? "justify-end" : "justify-start"
                    )}
                  >
                    <div className={cn(
                      "max-w-[70%] p-6 rounded-3xl text-[13px] leading-[1.6] shadow-sm",
                      msg.role === "user" 
                        ? "bg-indigo-600 text-white font-black shadow-xl shadow-indigo-100" 
                        : "bg-white border border-zinc-200 text-zinc-900 font-bold"
                    )}>
                      {msg.content}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-zinc-200/50 px-4 py-2.5 rounded-2xl flex space-x-1.5">
                    <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
           </div>

           {/* Input Substrate */}
           <div className="p-8 bg-transparent relative z-20">
              <div className="max-w-[800px] mx-auto relative group">
                 <div className="absolute inset-x-0 -top-8 h-8 bg-linear-to-t from-zinc-50 to-transparent pointer-events-none" />
                 <div className="relative">
                    <textarea 
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSend();
                        }
                      }}
                      placeholder="Prompt the Strategy Architect..."
                      className="w-full bg-white border-2 border-zinc-200 rounded-[2.5rem] p-6 pr-20 focus:outline-none focus:border-indigo-600 focus:ring-8 focus:ring-indigo-600/5 transition-all shadow-premium placeholder:text-zinc-300 min-h-[80px] max-h-[200px] resize-none text-[13px] font-bold text-zinc-900"
                    />
                    <button 
                      onClick={handleSend}
                      disabled={!input.trim() || isTyping}
                      className="absolute right-4 bottom-4 p-4 bg-zinc-900 text-white rounded-full hover:bg-zinc-800 transition-all shadow-xl hover:scale-105 active:scale-95 disabled:opacity-30"
                    >
                       <Send size={20} />
                    </button>
                 </div>
              </div>
           </div>
        </main>
      </div>
    </div>
  );
}
