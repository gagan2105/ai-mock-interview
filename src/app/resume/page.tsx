"use client";

import { useState } from "react";
import { 
  FileText, 
  Sparkles, 
  ArrowRight, 
  TrendingUp, 
  Zap, 
  ShieldCheck, 
  Search, 
  Copy, 
  RotateCcw,
  CheckCircle2,
  ChevronRight,
  BrainCircuit,
  Shield
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface Optimization {
  legacy: string;
  optimized: string;
  signalIncrease: number;
  insight: string;
}

export default function ResumeOptimizer() {
  const [resumeText, setResumeText] = useState("");
  const [optimizations, setOptimizations] = useState<Optimization[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleOptimize = async () => {
    if (!resumeText.trim()) return;
    setIsLoading(true);
    
    try {
      const res = await fetch("/api/optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText }),
      });
      const data = await res.json();
      setOptimizations(data.optimizations || []);
    } catch (error) {
      console.error("Optimization failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const totalImprovement = optimizations.length > 0 
    ? Math.round(optimizations.reduce((acc, opt) => acc + opt.signalIncrease, 0) / optimizations.length)
    : 0;

  return (
    <div className="max-w-[1400px] mx-auto p-6 md:p-10 space-y-12 min-h-full pb-20">
      
      {/* Precision Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-zinc-100">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-zinc-400">Neural Resume Evolution</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-zinc-900 italic uppercase underline underline-offset-8 decoration-indigo-600/20">Career <span className="not-italic text-zinc-900 uppercase">Optimizer</span></h1>
        </div>
        
        <div className="flex items-center space-x-4">
           {optimizations.length > 0 && (
             <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="px-6 py-3 bg-zinc-900 border border-zinc-900 rounded-2xl text-xs font-black text-white uppercase tracking-widest shadow-xl shadow-zinc-200 flex items-center space-x-3"
             >
                <TrendingUp size={16} className="text-emerald-400" />
                <span>Overall Signal Delta: <span className="text-emerald-400">+{totalImprovement}%</span></span>
             </motion.div>
           )}
           <button 
             onClick={() => { setResumeText(""); setOptimizations([]); }}
             className="p-4 rounded-2xl bg-white border border-zinc-200 text-zinc-400 hover:text-zinc-900 transition-all shadow-sm"
           >
             <RotateCcw size={18} />
           </button>
        </div>
      </section>

      {/* Main Interface Substrate */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Input Column */}
        <div className="lg:col-span-5 space-y-6">
           <div className="flex items-center justify-between px-2">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-900">Legacy Career Substrate</h3>
              <span className="text-[9px] font-black uppercase text-zinc-400">Paste Resume Bullets</span>
           </div>
           
           <div className="relative group">
              <div className="absolute -inset-0.5 bg-linear-to-br from-indigo-500/10 to-emerald-500/10 rounded-[2.5rem] blur opacity-0 group-hover:opacity-100 transition duration-500" />
              <textarea 
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="e.g., 'Lead a team of 4 to deploy a new features. Fixed many bugs and made things faster.'"
                className="w-full h-[500px] bg-white border border-zinc-200 rounded-[2.5rem] p-10 text-xs font-bold text-zinc-600 focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 transition-all placeholder:text-zinc-300 relative z-10 leading-relaxed shadow-premium"
              />
           </div>

           <button 
             onClick={handleOptimize}
             disabled={isLoading || !resumeText.trim()}
             className="w-full py-5 rounded-2xl bg-zinc-900 text-white font-black text-sm hover:bg-black hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:grayscale transition-all shadow-2xl shadow-zinc-200 flex items-center justify-center space-x-3 group uppercase italic tracking-tighter"
           >
              {isLoading ? (
                <div className="flex space-x-1.5 items-center">
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              ) : (
                <>
                  <Sparkles size={18} fill="white" className="group-hover:scale-120 transition-transform" />
                  <span>Evolve Career Signal</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
           </button>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-7 space-y-6">
           <div className="flex items-center justify-between px-2">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-indigo-600">Neural Optimized Vectors</h3>
              <span className="text-[9px] font-black uppercase text-zinc-400">High-Signal STAR Rewrites</span>
           </div>

           <div className="space-y-6 min-h-[500px]">
              <AnimatePresence mode="popLayout">
                {optimizations.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center p-12 space-y-6 bg-zinc-50 border-2 border-dashed border-zinc-200 rounded-[2.5rem]"
                  >
                     <div className="w-16 h-16 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-300">
                        <BrainCircuit size={32} />
                     </div>
                     <div className="space-y-2">
                        <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Ready for Intelligence Scan</p>
                        <p className="text-xs text-zinc-400 font-medium max-w-xs leading-relaxed italic">
                          "Neural weights are initialized. Paste your career substrate to begin vector optimization."
                        </p>
                     </div>
                  </motion.div>
                ) : (
                  optimizations.map((opt, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="p-8 rounded-[2.5rem] bg-white border border-zinc-200 shadow-premium space-y-6 relative overflow-hidden group"
                    >
                       <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
                          <Shield size={120} className="text-zinc-900" />
                       </div>
                       
                       <div className="relative z-10 space-y-4">
                          <div className="flex items-center justify-between">
                             <div className="flex items-center space-x-2 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-lg">
                                <Zap size={12} className="text-indigo-600 fill-indigo-600" />
                                <span className="text-[9px] font-black uppercase tracking-widest text-indigo-600 italic">Vector_{idx + 1}</span>
                             </div>
                             <div className="flex items-center space-x-2">
                                <span className="text-[10px] font-black uppercase text-emerald-500 italic">Signal +{opt.signalIncrease}%</span>
                                <button 
                                  onClick={() => copyToClipboard(opt.optimized, idx)}
                                  className="p-2 rounded-lg hover:bg-zinc-50 text-zinc-400 hover:text-zinc-900 transition-all"
                                >
                                  {copiedIndex === idx ? <CheckCircle2 size={16} className="text-emerald-500" /> : <Copy size={16} />}
                                </button>
                             </div>
                          </div>

                          <div className="space-y-4 pt-2">
                             <div className="space-y-1.5 opacity-40">
                                <div className="text-[8px] font-black uppercase tracking-widest text-zinc-400">Legacy Substrate</div>
                                <p className="text-[10px] font-bold leading-relaxed">{opt.legacy}</p>
                             </div>
                             <div className="space-y-1.5">
                                <div className="text-[8px] font-black uppercase tracking-widest text-indigo-600 flex items-center space-x-1">
                                   <Sparkles size={10} />
                                   <span>Neural Optimized</span>
                                </div>
                                <p className="text-xs font-black leading-relaxed text-zinc-900 underline underline-offset-4 decoration-indigo-100">{opt.optimized}</p>
                             </div>
                          </div>

                          <div className="pt-4 border-t border-zinc-50 flex items-center justify-between">
                             <div className="flex items-center space-x-2">
                                <Search size={12} className="text-zinc-300" />
                                <span className="text-[9px] font-bold text-zinc-400 italic">Insight: {opt.insight}</span>
                             </div>
                             <button className="text-[9px] font-black uppercase tracking-widest text-indigo-600 hover:underline flex items-center space-x-1 decoration-2">
                                <span>Refine Sequence</span>
                                <ChevronRight size={10} />
                             </button>
                          </div>
                       </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
           </div>
        </div>
      </div>
    </div>
  );
}
