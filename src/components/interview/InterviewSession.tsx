"use client";

import { useState, useEffect, useRef } from "react";
import { 
  Mic, 
  MicOff, 
  Send, 
  ArrowLeft, 
  Code2, 
  MessagesSquare, 
  Terminal as TerminalIcon, 
  Activity, 
  BrainCircuit,
  Zap,
  ShieldCheck,
  Target,
  Heart,
  Cpu
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { AudioVisualizer } from "./AudioVisualizer";
import { CodeEditor } from "./CodeEditor";

interface InterviewSessionProps {
  role: string;
  difficulty: string;
  persona: string;
  resumeData?: any;
  isPressureMode?: boolean;
  onEnd: (messages: any[], latencies: number[], isPressureMode: boolean) => void;
}

export function InterviewSession({ role, difficulty, persona, resumeData, isPressureMode: initialPressureMode, onEnd }: InterviewSessionProps) {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [activeTab, setActiveTab] = useState<"chat" | "code">("chat");
  const [isExecutiveMode, setIsExecutiveMode] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [thoughtStartTime, setThoughtStartTime] = useState<number | null>(Date.now());
  const [latencies, setLatencies] = useState<number[]>([]);
  const [nudge, setNudge] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isPressureMode, setIsPressureMode] = useState(initialPressureMode || false);
  const [stressLevel, setStressLevel] = useState(35);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const simId = useRef(Math.random().toString(36).substr(2, 6).toUpperCase());

  const personaTheme = {
    strict: { color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/20", glow: "border-red-500/40" },
    friendly: { color: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/20", glow: "border-indigo-500/40" },
    technical: { color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20", glow: "border-emerald-500/40" },
  }[persona as "strict" | "friendly" | "technical"] || { color: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/20", glow: "border-indigo-500/40" };

  const isTechnical = role === "swe" || role === "ds";

  const speak = (text: string) => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(v => v.name.includes("Google US English") || v.name.includes("Samantha"));
      if (preferredVoice) utterance.voice = preferredVoice;
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    const startInterview = async () => {
      setIsLoading(true);
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            role, 
            difficulty, 
            persona, 
            messages: [], 
            resumeData, 
            isPressureMode 
          }),
        });
        
        if (!res.ok) throw new Error("Neural signal lost");
        
        const data = await res.json();
        setMessages([{ role: "assistant", content: data.message }]);
        speak(data.message);
        setThoughtStartTime(Date.now());
        setTimeLeft(60);
      } catch (err) {
        console.error("Failed to start interview:", err);
        setMessages([{ 
          role: "assistant", 
          content: "⚠️ [SYSTEM_ALERT: NEURAL_LINK_INTERRUPTED] \n\nThe cognitive substrate has encountered a synchronization error. Please verify your connection or interface config. Simulation continuing in localized fallback mode." 
        }]);
        setIsExecutiveMode(false);
      } finally {
        setIsLoading(false);
      }
    };
    startInterview();
  }, [role, difficulty, persona]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  // Response Timer & Heuristic Stress Detection
  useEffect(() => {
    if (isLoading || isSpeaking || !thoughtStartTime) return;
    const interval = setInterval(() => {
      const elapsed = Date.now() - thoughtStartTime;
      
      // Timer Logic
      setTimeLeft(prev => {
        if (prev <= 0 && isPressureMode) {
          setNudge("CRITICAL: Time-slice exceeded. Providing signal now.");
          return 0;
        }
        return Math.max(0, prev - 1);
      });

      // Stress Logic
      if (input.length > 500) setStressLevel(prev => Math.min(95, prev + 2));
      if (timeLeft < 15) setStressLevel(prev => Math.min(95, prev + 5));

      if (input.length > 300 && !nudge) {
        setNudge("Summarize focus. Deep logic detected.");
      } else if (elapsed > 45000 && input.length < 10 && !nudge) {
        setNudge("Thought probe active. Need architectural signal.");
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [input, isLoading, isSpeaking, thoughtStartTime, nudge, timeLeft, isPressureMode]);

  useEffect(() => {
    if (nudge) {
      const timer = setTimeout(() => setNudge(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [nudge]);

  const toggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognition) return alert("Speech recognition not supported.");
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.onresult = (event: any) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setInput(transcript);
      };
      recognitionRef.current.start();
      setIsRecording(true);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { role: "user", content: input };
    const currentLatency = thoughtStartTime ? Date.now() - thoughtStartTime : 0;
    setLatencies((prev) => [...prev, currentLatency]);
    
    setInput("");
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    }

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          role, 
          difficulty, 
          persona, 
          messages: [...messages, userMessage],
          resumeData,
          isPressureMode
        }),
      });
      
      if (!response.ok) throw new Error("Neural signal lost");
      
      const data = await response.json();
      if (data.message) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.message }]);
        speak(data.message);
        setThoughtStartTime(Date.now());
        setTimeLeft(60);
        setStressLevel(35);
      }
    } catch (error) {
      console.error("Interview Error:", error);
      setMessages((prev) => [...prev, { 
        role: "assistant", 
        content: "⚠️ [SYSTEM_ALERT: NEURAL_LINK_INTERRUPTED] \n\nThe cognitive substrate has encountered a synchronization error. Please verify your connection or interface config. Simulation continuing in localized fallback mode." 
      }]);
      setIsExecutiveMode(false); // Drop to console for visibility
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-zinc-50/50 relative overflow-hidden">
      {/* Simulation Header */}
      <div className="flex items-center justify-between px-6 h-16 bg-white border-b border-zinc-200 shadow-sm relative z-40">
        <div className="flex items-center space-x-6">
          <button onClick={() => onEnd(messages, latencies, isPressureMode)} className="text-zinc-400 hover:text-zinc-900 transition-all flex items-center space-x-2 group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Abandon Simulation</span>
          </button>
          <div className="h-4 w-px bg-zinc-100" />
          <div className="flex items-center space-x-2">
            <div className={cn("w-2 h-2 rounded-full", isLoading ? "bg-amber-500 animate-bounce" : "bg-emerald-500 animate-pulse")} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-900">SIM_{simId.current}</span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsPressureMode(!isPressureMode)}
              className={cn(
                "flex items-center space-x-2 px-4 py-1.5 rounded-xl border-2 transition-all font-black text-[10px] uppercase tracking-widest",
                isPressureMode ? "bg-red-900 border-red-900 text-white shadow-xl shadow-red-200" : "bg-white border-zinc-100 text-zinc-400"
              )}
            >
              <span>Pressure Mode</span>
              <div className={cn("w-2 h-2 rounded-full", isPressureMode ? "bg-red-400 animate-pulse" : "bg-zinc-200")} />
            </button>

           <button 
             onClick={() => setIsExecutiveMode(!isExecutiveMode)}
             className={cn(
               "flex items-center space-x-2 px-4 py-1.5 rounded-xl border-2 transition-all font-black text-[10px] uppercase tracking-widest",
               isExecutiveMode ? "bg-zinc-900 border-zinc-900 text-white shadow-xl" : "bg-white border-zinc-100 text-zinc-400"
             )}
           >
             <span>Executive Mode</span>
             <div className={cn("w-2 h-2 rounded-full", isExecutiveMode ? "bg-emerald-400 animate-pulse" : "bg-zinc-200")} />
           </button>

          {isTechnical && (
            <div className="flex items-center bg-zinc-100/80 rounded-xl p-1 border border-zinc-200">
              <button onClick={() => setActiveTab("chat")} className={cn("px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all", activeTab === "chat" ? "bg-white text-zinc-900 shadow-premium" : "text-zinc-400")}>Console</button>
              <button onClick={() => setActiveTab("code")} className={cn("px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all", activeTab === "code" ? "bg-white text-zinc-900 shadow-premium" : "text-zinc-400")}>Script Editor</button>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden relative">
        {/* Executive Mode Overlay */}
        <AnimatePresence>
          {isExecutiveMode && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-30 bg-zinc-950 flex flex-col items-center justify-center pointer-events-none p-12"
            >
               {/* Nudge Overlay */}
               <AnimatePresence>
                 {nudge && (
                   <motion.div 
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, scale: 0.9 }}
                     className={cn("absolute top-12 px-6 py-3 rounded-2xl border-2 shadow-2xl flex items-center space-x-3 backdrop-blur-xl z-50", personaTheme.bg, personaTheme.border)}
                   >
                     <Zap size={16} className={personaTheme.color} />
                     <span className={cn("text-[10px] font-black uppercase tracking-[0.2em]", personaTheme.color)}>{nudge}</span>
                   </motion.div>
                 )}
               </AnimatePresence>

               <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
               <div className={cn("absolute w-[800px] h-[800px] rounded-full blur-[150px] opacity-20", personaTheme.bg)} />
               
               <div className="relative z-10 flex flex-col items-center space-y-12">
                  <div className="relative group">
                     <div className={cn("w-56 h-56 rounded-full border-8 bg-zinc-900 flex items-center justify-center overflow-hidden transition-all duration-1000 shadow-2xl", personaTheme.border)}>
                        <div className={cn("w-full h-full bg-zinc-800 transition-all duration-2000 flex items-center justify-center", isSpeaking ? "scale-105 saturate-100" : "scale-100 saturate-0")}>
                           <BrainCircuit size={80} className={cn("transition-all duration-1000", isSpeaking ? personaTheme.color : "text-zinc-600")} />
                        </div>
                     </div>
                     <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500">
                        {persona.toUpperCase()}_NODE_ACTIVE
                     </div>
                  </div>

                  <div className="flex flex-col items-center space-y-6">
                     <h2 className="text-4xl font-black tracking-tighter text-white uppercase italic">Neural_Simulation</h2>
                     <div className="flex items-center space-x-8">
                        <div className="flex flex-col items-center">
                           <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-1">Time Slice</span>
                           <span className={cn("text-sm font-black font-mono transition-colors", timeLeft < 15 ? "text-red-500 animate-pulse" : "text-emerald-400")}>00:{timeLeft.toString().padStart(2, '0')}</span>
                        </div>
                        <div className="h-8 w-px bg-zinc-800" />
                        <div className="flex flex-col items-center">
                           <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-1">Neural Load</span>
                           <span className="text-sm font-black font-mono text-indigo-400">{(100 - timeLeft * 1.5).toFixed(1)}%</span>
                        </div>
                     </div>
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chat Pane */}
        <div className={cn(
          "flex-1 flex flex-col transition-all duration-500 border-r border-zinc-200 z-10",
          isTechnical && activeTab === "code" ? "hidden md:flex md:w-[450px] md:flex-none" : "w-full",
          isExecutiveMode ? "opacity-0 invisible scale-95" : "opacity-100 visible scale-100"
        )}>
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-10 bg-white/40">
            <AnimatePresence initial={false}>
              {messages.map((msg, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={cn("flex w-full", msg.role === "user" ? "justify-end" : "justify-start")}>
                  <div className={cn("max-w-[85%] p-5 rounded-2xl text-[13px] leading-relaxed shadow-sm font-bold", msg.role === "user" ? "bg-zinc-900 text-white" : "bg-white border border-zinc-100 text-zinc-900 text-lg shadow-lg shadow-zinc-100")}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-zinc-100 px-5 py-3 rounded-2xl flex space-x-2 shadow-sm">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
          </div>

          <div className="p-8 bg-white border-t border-zinc-100">
            <div className="relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={isRecording ? "Listening..." : "Response vector input..."}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-3xl p-6 pr-40 focus:outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all min-h-[140px] resize-none text-sm font-bold text-zinc-900"
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              />
              <div className="absolute right-6 bottom-6 flex items-center space-x-3">
                <button 
                  onClick={toggleRecording} 
                  className={cn("p-3.5 rounded-2xl border transition-all", isRecording ? "bg-red-500 border-red-600 text-white animate-pulse" : "bg-white border-zinc-200 text-zinc-400 hover:text-zinc-900")}
                >
                  {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
                </button>
                <button 
                  onClick={handleSend} 
                  disabled={!input.trim() || isLoading}
                  className="p-3.5 bg-indigo-600 text-white rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 disabled:opacity-30 transition-all"
                >
                  <Send size={20} strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Code Pane */}
        {isTechnical && activeTab === "code" && (
           <div className="flex-1 bg-white p-6 z-10 w-full animate-in fade-in slide-in-from-right-10 duration-500">
              <div className="h-full rounded-[2.5rem] border border-zinc-200 overflow-hidden shadow-2xl">
                 <CodeEditor language={role === "swe" ? "javascript" : "python"} defaultValue="// Write your implementation here..." />
              </div>
           </div>
        )}
      </div>

      {/* Biometric Stats Bar */}
      <div className="absolute bottom-6 left-6 z-50 bg-white/90 backdrop-blur-xl border border-zinc-200 px-6 py-3 rounded-2xl shadow-2xl flex items-center space-x-8">
          <div className="flex flex-col">
             <span className="text-[9px] font-black uppercase text-zinc-400 mb-1 tracking-widest">Cognitive_Stress</span>
             <div className="h-1.5 w-32 bg-zinc-100 rounded-full overflow-hidden">
                <motion.div animate={{ width: `${stressLevel}%` }} className={cn("h-full transition-colors", stressLevel > 70 ? "bg-red-500" : "bg-indigo-600")} />
             </div>
          </div>
          <div className="w-px h-8 bg-zinc-100" />
          <div className="flex flex-col">
             <span className="text-[9px] font-black uppercase text-zinc-400 mb-1 tracking-widest">Logic_Clarity</span>
             <span className="text-xs font-black text-emerald-600 uppercase">{(95 - (stressLevel / 10)).toFixed(1)}%</span>
          </div>
      </div>
    </div>
  );
}
