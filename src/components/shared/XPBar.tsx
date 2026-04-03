"use client";

import { motion } from "framer-motion";
import { Zap, ShieldCheck, Trophy, Target } from "lucide-react";
import { cn } from "@/lib/utils";

interface XPBarProps {
  xp: number;
  level: number;
  className?: string;
}

const LEVELS = [
  { name: "Junior Engineer", min: 0, color: "text-zinc-600" },
  { name: "Support Engineer", min: 500, color: "text-blue-500" },
  { name: "Mid-Level Engineer", min: 1500, color: "text-indigo-500" },
  { name: "Senior Engineer", min: 3000, color: "text-emerald-500" },
  { name: "Staff Engineer", min: 5000, color: "text-amber-500" },
  { name: "Principal Architect", min: 8000, color: "text-purple-600" },
];

export function XPBar({ xp, level, className }: XPBarProps) {
  const currentLevel = LEVELS.find((l, i) => i === level) || LEVELS[0];
  const nextLevel = LEVELS[level + 1] || null;
  
  const progress = nextLevel 
    ? ((xp - currentLevel.min) / (nextLevel.min - currentLevel.min)) * 100 
    : 100;

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-white shadow-xl">
             <Trophy size={18} />
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase text-zinc-400 tracking-[0.2em]">Neural Seniority Level</h4>
            <div className="flex items-center space-x-2">
              <span className={cn("text-lg font-black uppercase italic tracking-tighter", currentLevel.color)}>
                {currentLevel.name.split(" ")[0]}
              </span>
              <span className="text-lg font-black uppercase italic tracking-tighter text-zinc-900">
                {currentLevel.name.split(" ").slice(1).join(" ")}
              </span>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <p className="text-[10px] font-black uppercase text-zinc-400 tracking-[0.2em]">Neural_XP</p>
          <div className="flex items-center justify-end space-x-2">
             <span className="text-xl font-black font-mono text-zinc-900">{xp}</span>
             {nextLevel && (
               <span className="text-[10px] font-black text-zinc-300">/ {nextLevel.min}</span>
             )}
          </div>
        </div>
      </div>

      <div className="relative h-4 w-full bg-zinc-100 rounded-full p-1 shadow-inner overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="h-full bg-linear-to-r from-indigo-600 via-purple-600 to-indigo-500 rounded-full shadow-lg relative group"
        >
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%)] bg-size-[250%_250%] animate-[shimmer_2s_infinite]" />
        </motion.div>
      </div>

      {nextLevel && (
        <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-widest text-zinc-400">
          <div className="flex items-center space-x-1">
            <Target size={10} />
            <span>Next Milestone: {nextLevel.name}</span>
          </div>
          <span>{Math.round(nextLevel.min - xp)} XP Remaining</span>
        </div>
      )}
    </div>
  );
}
