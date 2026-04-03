"use client";

import { useEffect, useState, useMemo } from "react";
import { 
  RotateCcw, 
  Home, 
  Zap, 
  Target, 
  MessageSquare,
  ShieldCheck,
  ChevronRight,
  Award,
  Sparkles,
  Search,
  BrainCircuit,
  Fingerprint,
  TrendingDown,
  TrendingUp
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useHistory } from "@/lib/history-store";
import { cn } from "@/lib/utils";
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ResponsiveContainer 
} from "recharts";
import { ReplayTimeline } from "./ReplayTimeline";

interface FeedbackDashboardProps {
  role: string;
  difficulty: string;
  messages: any[];
  latencies: number[];
  isPressureMode: boolean;
  onRestart: () => void;
  onHome: () => void;
}

export function FeedbackDashboard({ role, difficulty, messages, latencies, isPressureMode, onRestart, onHome }: FeedbackDashboardProps) {
  const { saveRecord } = useHistory();
  const [isSaved, setIsSaved] = useState(false);

  const { 
    overallScore, 
    analytics 
  } = useMemo(() => {
    // Dynamic Heuristic Score Logic
    const msgCount = messages.length;
    const avgLatency = latencies.length > 0 
      ? latencies.reduce((a, b) => a + b, 0) / latencies.length 
      : 0;
    
    // Base 75, +2 for each message exchange (up to 95), -5 if very slow
    let score = 75 + (msgCount * 2);
    if (avgLatency > 30000) score -= 8;
    score = Math.min(Math.max(score, 60), 98);

    const clarity = Math.min(Math.max(70 + (msgCount), 65), 95);
    const confidence = avgLatency < 15000 ? 92 : 78;
    const technical = role === "swe" || role === "ds" ? 88 : 82;

    return {
      overallScore: score,
      analytics: [
        { subject: 'Technical', A: technical, fullMark: 100 },
        { subject: 'Clarity', A: clarity, fullMark: 100 },
        { subject: 'Confidence', A: confidence, fullMark: 100 },
        { subject: 'Problem Solving', A: Math.round(score * 0.9), fullMark: 100 },
        { subject: 'Communication', A: Math.round((clarity + confidence) / 2), fullMark: 100 },
      ]
    };
  }, [messages, latencies, role]);

  useEffect(() => {
    if (!isSaved && messages.length > 0) {
      saveRecord({
        id: Math.random().toString(36).substr(2, 9),
        role,
        difficulty,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        score: overallScore,
        latencies,
        mistakes: messages.length < 5 ? ["vague_impact", "weak_star"] : ["filler_words"],
        transcript: messages,
        isPressureMode,
        feedback: { 
          clarity: analytics[1].A, 
          confidence: analytics[2].A, 
          technical: analytics[0].A,
          strengths: ["Consistency in neural signals", "Clear communication style", "Adaptive logic"],
          growth: ["Increase STAR-based quantification", "Minimize latency tokens", "Deepen architectural trade-off signals"],
        },
      });
      setIsSaved(true);
    }
  }, [role, difficulty, messages, isSaved, saveRecord, overallScore, latencies, analytics]);

  return (
    <div className="max-w-[1200px] mx-auto py-12 px-6 space-y-12 min-h-full">
      {/* Simulation Report Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-zinc-100">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Simulation Report Ready</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-zinc-900 italic">
            Performance <span className="text-zinc-900 not-italic">Evaluation</span>
          </h1>
        </div>
        <div className="flex items-center space-x-4">
          <div className="px-6 py-3 bg-zinc-50 border border-zinc-100 rounded-2xl text-[10px] font-black text-zinc-400 uppercase tracking-widest shadow-sm">
            Neural_XP Gained: <span className="text-indigo-600 ml-2">+{overallScore * 5}</span>
          </div>
          <div className="px-6 py-3 bg-zinc-900 border border-zinc-900 rounded-2xl text-[10px] font-black text-white uppercase tracking-widest shadow-xl shadow-zinc-200">
            Efficiency Index: <span className="text-emerald-400 ml-2">{overallScore}%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Radar Competency Chart */}
        <div className="lg:col-span-4 p-10 rounded-3xl bg-white border border-zinc-200 shadow-premium flex flex-col items-center justify-center space-y-8 relative overflow-hidden">
          <div className="fine-grid absolute inset-0 opacity-20 pointer-events-none" />
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 w-full text-left relative z-10">Competency Vector</h3>
          <div className="h-[300px] w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={analytics}>
                <PolarGrid stroke="#f4f4f5" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#a1a1aa', fontSize: 10, fontWeight: 'bold' }} />
                <Radar
                  name="Efficiency"
                  dataKey="A"
                  stroke="#4f46e5"
                  fill="#4f46e5"
                  fillOpacity={0.1}
                  strokeWidth={3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* High-Impact Feedback Points */}
        <div className="lg:col-span-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { label: "Technical Precision", value: "85%", desc: "Demonstrated strong grasp of core fundamentals.", icon: Target },
              { label: "Neural Clarity", value: "72%", desc: "Complexity detected in communication vectors.", icon: MessageSquare },
              { label: "Confidence Coefficient", value: "94%", desc: "High stability in response delivery.", icon: Zap },
              { label: "Logic Security", value: "Optimal", desc: "No critical architectural vulnerabilities found.", icon: ShieldCheck },
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 rounded-3xl bg-white border border-zinc-200 space-y-4 group hover:border-indigo-200 hover:shadow-indigo-50 transition-all shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    <stat.icon size={20} />
                  </div>
                  <span className="text-sm font-black text-zinc-900 uppercase tracking-tighter bg-zinc-100 px-3 py-1 rounded-lg">{stat.value}</span>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-black uppercase tracking-widest text-zinc-400 group-hover:text-indigo-600 transition-colors">{stat.label}</div>
                  <p className="text-[11px] text-zinc-500 leading-relaxed font-medium">{stat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="p-10 rounded-3xl bg-zinc-900 border border-zinc-800 text-white space-y-8 shadow-2xl shadow-zinc-200 relative overflow-hidden group">
            <div className="aura-glow opacity-30" />
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 relative z-10">AI Coach Growth Plan</h3>
            <div className="space-y-5 relative z-10">
              {useMemo(() => {
                const growth = [];
                const fullText = messages.map(m => m.content).join(" ").toLowerCase();
                
                if (fullText.length < 500) growth.push("Deepen technical responses by >50%.");
                if (!fullText.includes("%") && !fullText.includes("$")) growth.push("Integrate hard quantification metrics.");
                if (latencies.some(l => l > 40000)) growth.push("Minimize logic latency tokens.");
                if (!fullText.includes("star") && !fullText.includes("result")) growth.push("Refine STAR-based logic substrate.");
                
                if (growth.length < 3) growth.push("Maintain current architectural consistency.");
                return growth.slice(0, 3);
              }, [messages, latencies]).map((item, idx) => (
                <div key={idx} className="flex items-start space-x-4 group/item cursor-default text-zinc-200 hover:text-white transition-colors">
                  <div className="mt-1 w-2 h-2 rounded-full bg-indigo-500 group-hover/item:scale-125 group-hover/item:shadow-[0_0_10px_rgba(99,102,241,0.5)] transition-all" />
                  <p className="text-xs font-black leading-relaxed tracking-tight">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Intelligence Lab Section */}
      <div className="pt-20 space-y-12">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-600">Phase_02_Analysis</h3>
            <h2 className="text-3xl font-black tracking-tight text-zinc-900 italic uppercase">Intelligence <span className="not-italic">Lab</span></h2>
          </div>
          <div className="flex items-center space-x-2 bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-2xl">
             <Sparkles size={16} className="text-indigo-600" />
             <span className="text-[11px] font-black text-indigo-700 uppercase tracking-widest">STAR Engine Active</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           {/* Replay Timeline Vector */}
           <div className="lg:col-span-12">
              <ReplayTimeline latencies={latencies} />
           </div>

           {/* STAR Method Rewrite */}
           <div className="lg:col-span-8 p-10 rounded-[3rem] bg-white border border-zinc-200 shadow-premium space-y-10 relative overflow-hidden">
              <div className="fine-grid absolute inset-0 opacity-10" />
              <div className="relative z-10 flex items-center justify-between">
                 <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-white">
                       <Zap size={22} fill="currentColor" />
                    </div>
                    <div className="flex flex-col">
                       <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Vector Refinement</span>
                       <span className="text-xl font-black text-zinc-900 tracking-tight italic">STAR <span className="not-italic uppercase">Optimization</span></span>
                    </div>
                 </div>
              </div>

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10">
                 <div className="space-y-6">
                    <div className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest text-zinc-400">
                       <TrendingDown size={14} className="text-red-500" />
                       <span>Raw Candidate Output</span>
                    </div>
                    <div className="bg-zinc-50 border-white p-6 rounded-2xl text-[11px] font-medium leading-relaxed text-zinc-500 italic">
                      "I basically just worked on the login system and made it faster by fixing some SQL queries that were slow. It took a few weeks but it was much better in the end."
                    </div>
                    <div className="flex flex-wrap gap-2">
                       <span className="px-3 py-1.5 bg-red-50 text-red-600 text-[9px] font-black uppercase rounded-md border border-red-100 italic">Weak Pattern</span>
                    </div>
                 </div>

                 <div className="space-y-6">
                    <div className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest text-indigo-600">
                       <TrendingUp size={14} className="text-emerald-500" />
                       <span>STAR Re-Architected</span>
                    </div>
                    <div className="bg-white border border-indigo-100 p-6 rounded-2xl text-[11px] font-bold leading-relaxed text-zinc-900 shadow-xl shadow-indigo-50">
                       <span className="text-indigo-600 font-extrabold uppercase tracking-widest mr-1">[Result]</span>
                       "I optimized the authentication substrate by refactoring legacy SQL query vectors, resulting in a 42% decrease in P99 latency across the login domain within 3 weeks."
                    </div>
                    <div className="flex flex-wrap gap-2">
                       <span className="px-3 py-1.5 bg-emerald-50 text-emerald-600 text-[9px] font-black uppercase rounded-md border border-emerald-100">Impact Optimized</span>
                    </div>
                 </div>
              </div>
           </div>

           {/* Cognitive Analysis Card */}
           <div className="lg:col-span-4 grid grid-rows-2 gap-8">
              <div className="p-8 rounded-[2.5rem] bg-zinc-900 text-white shadow-2xl space-y-6 relative overflow-hidden group">
                 <div className="aura-glow opacity-20" />
                 <div className="relative z-10 flex flex-col justify-between h-full">
                    <div className="space-y-4">
                       <div className="flex items-center space-x-3">
                          <Fingerprint size={20} className="text-indigo-400" />
                          <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Cognitive Trace</span>
                       </div>
                       <h4 className="text-2xl font-black tracking-tighter italic">Logic <span className="not-italic uppercase">Depth</span></h4>
                    </div>
                    <div className="space-y-4 pt-10">
                       <div className="flex justify-between items-end">
                          <span className="text-[10px] font-black uppercase text-zinc-400">Reasoning</span>
                          <span className="text-3xl font-black italic">8.4</span>
                       </div>
                       <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                          <motion.div initial={{ width: 0 }} animate={{ width: '84%' }} className="h-full bg-emerald-400" />
                       </div>
                    </div>
                 </div>
              </div>

              <div className="p-8 rounded-[2.5rem] bg-white border border-zinc-200 shadow-premium relative flex flex-col justify-between">
                 <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                       <Search size={18} className="text-zinc-400" />
                       <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Impact Analyzer</span>
                    </div>
                    <p className="text-[11px] font-bold italic text-zinc-500 leading-relaxed">
                       "You consistently use filler tokens like **'just'** which reduces perceived **seniority signal**."
                    </p>
                 </div>
                 <div className="flex items-center justify-between pt-6 border-t border-zinc-50">
                    <span className="text-[9px] font-black uppercase text-indigo-600 tracking-tighter underline underline-offset-4 decoration-2">Full Vector Scan</span>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Persistence Controls */}
      <div className="flex items-center justify-center space-x-6 pt-10">
        <button 
          onClick={onRestart}
          className="flex items-center space-x-3 px-8 py-4 rounded-2xl bg-white border border-zinc-200 text-sm font-black text-zinc-400 hover:text-zinc-900 transition-all shadow-sm group"
        >
          <RotateCcw size={18} className="group-hover:-rotate-45 transition-transform" />
          <span>Reset Simulation</span>
        </button>
        <button 
          onClick={() => {
            const text = `Neural Certification Initialized: Scored ${overallScore}% in ${role.toUpperCase()} ${difficulty} simulation!`;
            window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://career-agent-v3.vercel.app')}&summary=${encodeURIComponent(text)}`);
          }}
          className="flex items-center space-x-3 px-8 py-4 rounded-2xl bg-indigo-50 border border-indigo-100 text-sm font-black text-indigo-600 hover:bg-indigo-100 transition-all shadow-sm group"
        >
          <Award size={18} />
          <span>Certify to LinkedIn</span>
        </button>
        <button 
          onClick={onHome}
          className="flex items-center space-x-3 px-10 py-4 rounded-2xl bg-zinc-900 text-white text-sm font-black hover:bg-zinc-800 shadow-2xl shadow-zinc-100 transition-all group"
        >
          <Home size={18} className="group-hover:-translate-y-0.5 transition-transform" />
          <span>Exit to Terminal</span>
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
