"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Brain, Code, Palette, BarChart, Megaphone, Check, ArrowRight, Zap, Heart, Cpu } from "lucide-react";
import { motion } from "framer-motion";

export const roles = [
  { id: "swe", name: "Software Engineer", icon: Code, color: "text-blue-400" },
  { id: "pm", name: "Product Manager", icon: Brain, color: "text-purple-400" },
  { id: "ds", name: "Data Scientist", icon: BarChart, color: "text-emerald-400" },
  { id: "ux", name: "UX Designer", icon: Palette, color: "text-pink-400" },
  { id: "marketing", name: "Marketing", icon: Megaphone, color: "text-orange-400" },
];

export const difficulties = ["Junior", "Mid-Level", "Senior", "Lead / Staff"];
export const personas = [
  { id: "strict", name: "The Critic", desc: "Interrupts, challenges, and pushes back on vague answers.", icon: Zap },
  { id: "friendly", name: "The Coach", desc: "Encouraging, guides you through difficult vectors.", icon: Heart },
  { id: "technical", name: "The Architect", desc: "Drills into deep system design and trade-offs.", icon: Cpu },
];

interface RoleSelectionProps {
  onStart: (role: string, difficulty: string, persona: string) => void;
}

export function RoleSelection({ onStart }: RoleSelectionProps) {
  const [selectedRole, setSelectedRole] = useState(roles[0].id);
  const [selectedDifficulty, setSelectedDifficulty] = useState(difficulties[1]);
  const [selectedPersona, setSelectedPersona] = useState(personas[0].id);

  return (
    <div className="max-w-[1000px] mx-auto py-16 px-6 space-y-12 min-h-full">
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Environment Setup</span>
        </div>
        <h1 className="text-3xl font-black tracking-tight text-zinc-900 italic">
          Simulation <span className="text-zinc-900 not-italic">Parameters</span>
        </h1>
        <p className="text-sm text-zinc-500 max-w-xl leading-relaxed font-medium">
          Configure the neural experience vectors. The simulation will adapt its technical depth based on the selected experience substrate.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="flex items-center space-x-2 text-[10px] uppercase font-black tracking-widest text-zinc-400">
            <span>01. Discipline Selection</span>
          </div>
          <div className="space-y-3">
            {roles.map((role) => (
              <div
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                className={cn(
                  "cursor-pointer group relative p-5 rounded-2xl border transition-all duration-200",
                  selectedRole === role.id 
                    ? "bg-indigo-50/50 border-indigo-500/50 shadow-lg shadow-indigo-100/50" 
                    : "bg-white border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 shadow-sm"
                )}
              >
                <div className="flex items-center space-x-4">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center transition-all bg-white border border-zinc-100",
                    selectedRole === role.id ? "text-indigo-600 border-indigo-500/20 shadow-md shadow-indigo-100" : "text-zinc-400 group-hover:text-zinc-900"
                  )}>
                    <role.icon size={20} />
                  </div>
                  <div className="flex flex-col">
                    <span className={cn(
                      "text-sm font-black transition-colors uppercase tracking-tight",
                      selectedRole === role.id ? "text-zinc-900" : "text-zinc-500 group-hover:text-zinc-900"
                    )}>
                      {role.name}
                    </span>
                    <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-tighter">Neural Training Set</span>
                  </div>
                </div>
                {selectedRole === role.id && (
                  <motion.div layoutId="check" className="absolute right-6 top-1/2 -translate-y-1/2 text-indigo-600">
                    <Check size={18} strokeWidth={3} />
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-10">
          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-[10px] uppercase font-black tracking-widest text-zinc-400">
              <span>02. Seniority Vector</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {difficulties.map((diff) => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  className={cn(
                    "p-4 rounded-2xl border text-[11px] font-black uppercase tracking-widest transition-all",
                    selectedDifficulty === diff 
                      ? "bg-zinc-900 text-white border-zinc-900 shadow-xl shadow-zinc-200" 
                      : "bg-white border-zinc-200 text-zinc-400 hover:border-zinc-300 hover:text-zinc-900 shadow-sm"
                  )}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-[10px] uppercase font-black tracking-widest text-zinc-400">
              <span>03. Behavioral Persona</span>
            </div>
            <div className="space-y-2">
              {personas.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPersona(p.id)}
                  className={cn(
                    "w-full text-left p-4 rounded-xl border transition-all flex items-center space-x-4",
                    selectedPersona === p.id 
                      ? "bg-zinc-50 border-zinc-900 ring-1 ring-zinc-900" 
                      : "bg-white border-zinc-200 text-zinc-400 hover:border-zinc-300"
                  )}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center",
                    selectedPersona === p.id ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-400"
                  )}>
                    <p.icon size={14} />
                  </div>
                  <div className="flex flex-col">
                    <span className={cn(
                      "text-[11px] font-black uppercase tracking-tight",
                      selectedPersona === p.id ? "text-zinc-900" : "text-zinc-500"
                    )}>{p.name}</span>
                    <span className="text-[9px] font-bold text-zinc-400">{p.desc}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-zinc-200 shadow-premium space-y-6 relative overflow-hidden">
            <div className="fine-grid absolute inset-0 opacity-20 pointer-events-none" />
            <div className="relative z-10 space-y-6">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Finalize Sequence</h3>
              <p className="text-xs text-zinc-500 leading-relaxed font-medium">
                Initializing simulation for **{selectedRole.toUpperCase()}** at **{selectedDifficulty.toUpperCase()}** intensity with **{selectedPersona.toUpperCase()}** behavioral logic.
              </p>
              <button
                onClick={() => onStart(selectedRole, selectedDifficulty, selectedPersona)}
                className="w-full py-4 rounded-2xl bg-indigo-600 text-white font-black text-sm hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] shadow-2xl shadow-indigo-100 transition-all flex items-center justify-center space-x-3 group"
              >
                <span>Initialize Simulation</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
