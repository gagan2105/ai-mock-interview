"use client";

import { useHistory } from "@/lib/history-store";
import { 
  Play, 
  BrainCircuit, 
  ShieldCheck, 
  Zap, 
  Flame, 
  Award,
  Sparkles,
  Search,
  ArrowUpRight,
  ChevronRight,
  TrendingUp,
  Target,
  MessageSquare,
  Cpu
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { roles } from "@/components/interview/RoleSelection";

export default function MissionControl() {
  const { history } = useHistory();
  const streak = 4;
  const xp = 1250;

  return (
    <div className="max-w-[1400px] mx-auto p-6 md:p-10 space-y-12 min-h-full pb-20">
      
      {/* Precision Navigation / Mission Header */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-zinc-100">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400">Engineering Mission Control</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-zinc-900 italic uppercase">System <span className="not-italic text-zinc-900 italic">Ready</span></h1>
        </div>
        
        <div className="flex items-center gap-3">
           <div className="flex items-center space-x-4 bg-zinc-50 border border-zinc-100 px-6 py-3 rounded-2xl shadow-sm">
              <div className="flex flex-col items-center border-r border-zinc-200 pr-4">
                 <span className="text-[8px] font-black uppercase text-zinc-400 tracking-widest">Neural_XP</span>
                 <span className="text-sm font-black text-zinc-900">{xp}</span>
              </div>
              <div className="flex flex-col items-center">
                 <span className="text-[8px] font-black uppercase text-zinc-400 tracking-widest">Streak</span>
                 <div className="flex items-center space-x-1">
                    <Flame size={12} className="text-orange-500 fill-orange-500" />
                    <span className="text-sm font-black text-zinc-900">{streak}d</span>
                 </div>
              </div>
           </div>
           <Link 
            href="/practice"
            className="group flex items-center space-x-3 bg-zinc-900 text-white px-8 py-4 rounded-2xl font-black text-sm shadow-2xl shadow-zinc-200 hover:bg-black hover:scale-[1.02] transition-all"
          >
            <Play size={16} fill="white" className="group-hover:scale-110 transition-transform" />
            <span className="uppercase italic tracking-tighter">Initialize Simulation</span>
          </Link>
        </div>
      </section>

      {/* Primary Control Substrate */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Daily Neural Focus (AI Recommendations) */}
        <div className="lg:col-span-8 space-y-8">
           <div className="p-10 rounded-[3rem] bg-white border border-zinc-200 shadow-premium relative overflow-hidden group">
              <div className="fine-grid absolute inset-0 opacity-20 pointer-events-none" />
              <div className="aura-glow opacity-10" />
              
              <div className="relative z-10 space-y-10">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                       <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                          <BrainCircuit size={24} />
                       </div>
                       <div className="flex flex-col">
                          <h3 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Daily Focus Substrate</h3>
                          <span className="text-2xl font-black text-zinc-900 tracking-tight italic">Logic <span className="not-italic">Security Scaling</span></span>
                       </div>
                    </div>
                    <div className="px-4 py-1.5 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded-lg text-[9px] font-black uppercase tracking-widest italic">Critical Priority</div>
                 </div>

                 <p className="text-sm text-zinc-500 font-medium leading-relaxed max-w-xl">
                   "Your performance vectors show high accuracy but low architectural depth in **logic security**. Complete a 'Technical' persona simulation today to optimize this signal."
                 </p>

                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                    {[
                       { label: "Target XP", val: "+250", icon: Award },
                       { label: "Difficulty", val: "Senior", icon: Target },
                       { label: "Focus Domain", val: "Arch", icon: Cpu },
                    ].map((item, i) => (
                       <div key={i} className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center space-x-3">
                          <item.icon size={16} className="text-zinc-400" />
                          <div className="flex flex-col">
                             <span className="text-[8px] font-black uppercase tracking-widest text-zinc-400">{item.label}</span>
                             <span className="text-xs font-black text-zinc-900">{item.val}</span>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>
           </div>

           {/* Quick Start Vector Grids */}
           <div className="space-y-6">
              <div className="flex items-center justify-between px-2">
                 <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-900">Simulation Personnel</h3>
                 <span className="text-[9px] font-black uppercase text-zinc-400 tracking-widest">Select Persona Vector</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {[
                    { id: 'strict', name: "Strict Core", desc: "Interrupts & Challenges", color: "border-red-100 bg-red-50/50 text-red-600" },
                    { id: 'technical', name: "Architect", desc: "Pure System Logic", color: "border-indigo-100 bg-indigo-50/50 text-indigo-600" },
                    { id: 'friendly', name: "Standard", desc: "Coaching & Support", color: "border-emerald-100 bg-emerald-50/50 text-emerald-600" },
                 ].map((persona, i) => (
                    <div key={i} className={cn("p-8 rounded-[2.5rem] border shadow-sm hover:shadow-md transition-all cursor-pointer group relative overflow-hidden", persona.color)}>
                       <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-10 transition-opacity">
                          <Play size={40} fill="currentColor" />
                       </div>
                       <div className="space-y-4 relative z-10">
                          <div className="flex flex-col">
                             <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Persona_Auth</span>
                             <span className="text-lg font-black tracking-tight italic">{persona.name}</span>
                          </div>
                          <p className="text-[10px] font-bold opacity-60 italic">{persona.desc}</p>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Intelligence Sidebar Substrate */}
        <div className="lg:col-span-4 space-y-8">
           {/* Seniority Signal Matrix */}
           <div className="p-8 rounded-[3rem] bg-zinc-900 text-white shadow-2xl relative overflow-hidden group">
              <div className="aura-glow opacity-20 pointer-events-none" />
              <div className="relative z-10 space-y-8">
                 <div className="flex items-center space-x-3">
                    <Sparkles size={18} className="text-indigo-400" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Neural Senority Signal</span>
                 </div>
                 
                 <div className="flex flex-col items-center justify-center space-y-4 py-4">
                    <div className="relative w-40 h-40">
                       <svg className="w-full h-full transform -rotate-90">
                          <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-zinc-800" />
                          <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray={440} strokeDashoffset={440 - (440 * 0.72)} className="text-indigo-500 transition-all duration-1000 ease-out" />
                       </svg>
                       <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-4xl font-black italic tracking-tighter">7.2</span>
                          <span className="text-[8px] font-black uppercase tracking-widest text-zinc-500">Signal_Index</span>
                       </div>
                    </div>
                    <div className="text-center">
                       <span className="text-xl font-black italic uppercase">Senior <span className="not-italic text-indigo-400">Lead</span></span>
                       <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest mt-1">Current Intelligence Tier</p>
                    </div>
                 </div>
              </div>
           </div>

           {/* IMPACT Rewrite Challenge */}
           <div className="p-8 rounded-[3rem] bg-white border border-zinc-200 shadow-premium space-y-6 relative overflow-hidden">
              <div className="fine-grid absolute inset-0 opacity-10 pointer-events-none" />
              <div className="space-y-6 relative z-10">
                 <div className="flex items-center space-x-3">
                    <Zap size={18} className="text-amber-500 fill-amber-500" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">STAR Engine Mini</span>
                 </div>
                 <div className="space-y-2">
                    <h4 className="text-lg font-black text-zinc-900 tracking-tight italic uppercase">Impact <span className="not-italic">Mini-Challenge</span></h4>
                    <p className="text-xs text-zinc-500 leading-relaxed font-medium">Re-write this weak signal into a **Senior STAR** vector to earn +50 XP.</p>
                 </div>
                 <div className="bg-zinc-50 border border-zinc-100 p-4 rounded-xl text-[10px] font-bold text-zinc-400 italic">
                    "I made the app faster by fixing code."
                 </div>
                 <button className="w-full py-3 bg-zinc-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-colors shadow-lg shadow-zinc-100">
                    Submit Optimized Vector
                 </button>
              </div>
           </div>

           {/* Recent Progress Ticker */}
           <div className="p-8 rounded-[3rem] bg-white border border-zinc-200 shadow-premium space-y-6">
              <div className="flex items-center justify-between">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-900 px-1">Neural Ticker</h3>
                 <Link href="/profile" className="text-[9px] font-black uppercase text-indigo-600 underline underline-offset-4 decoration-2">Full Profile</Link>
              </div>
              <div className="space-y-4">
                 {[
                   { label: "Technical Precision", trend: "up", val: "+4.2%" },
                   { label: "STAR Consistency", trend: "up", val: "+12.1%" },
                   { label: "Logic Latency", trend: "down", val: "-140ms" },
                 ].map((stat, i) => (
                    <div key={i} className="flex justify-between items-center bg-zinc-50 p-4 rounded-2xl border border-zinc-100">
                       <span className="text-[10px] font-bold text-zinc-500">{stat.label}</span>
                       <span className={cn("text-xs font-black italic", stat.trend === 'up' ? "text-emerald-500" : "text-emerald-500")}>
                          {stat.val}
                       </span>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
