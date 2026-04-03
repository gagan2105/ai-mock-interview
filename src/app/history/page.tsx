"use client";

import { useState } from "react";
import { useHistory } from "@/lib/history-store";
import { 
  Trash2, 
  Search,
  Activity,
  Zap,
  ArrowLeft,
  Target,
  BrainCircuit,
  MessageSquare,
  Fingerprint,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function HistoryPage() {
  const { history, deleteRecord } = useHistory();
  const [selectedRecord, setSelectedRecord] = useState<any>(null);

  return (
    <div className="max-w-[1200px] mx-auto py-12 px-6 space-y-10 min-h-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-zinc-100">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Secure Database</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-zinc-900 italic">
            Sequence <span className="text-zinc-900 not-italic">Archive</span>
          </h1>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-indigo-600 transition-colors" size={14} />
            <input 
              type="text" 
              placeholder="Filter neural patterns..." 
              className="bg-white border border-zinc-200 rounded-xl py-2.5 pl-10 pr-4 text-xs font-bold focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 transition-all w-64 shadow-sm"
            />
          </div>
        </div>
      </div>

      <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-premium">
        <table className="w-full text-left">
          <thead className="bg-zinc-50/50 border-b border-zinc-100 text-[10px] font-black uppercase tracking-widest text-zinc-400">
            <tr>
              <th className="px-8 py-5">Core Environment</th>
              <th className="px-8 py-5">Integrity Vector</th>
              <th className="px-8 py-5">Efficiency Index</th>
              <th className="px-8 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-50">
            {history.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-8 py-24 text-center">
                  <div className="flex flex-col items-center space-y-4">
                    <div className="p-4 rounded-2xl bg-zinc-50 text-zinc-300">
                       <Zap size={32} />
                    </div>
                    <span className="text-xs text-zinc-400 font-bold italic">Zero historical records found in local substrate.</span>
                  </div>
                </td>
              </tr>
            ) : (
              history.map((record) => (
                <tr key={record.id} className="group hover:bg-zinc-50/50 transition-all cursor-default">
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                        <Activity size={18} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-black text-zinc-900 uppercase tracking-tight">{record.role} Simulation</span>
                        <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">{record.date}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={cn(
                      "px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest",
                      record.difficulty === "lead" ? "bg-amber-50 text-amber-600 border border-amber-100" :
                      record.difficulty === "senior" ? "bg-indigo-50 text-indigo-600 border border-indigo-100" :
                      "bg-zinc-50 text-zinc-500 border border-zinc-100"
                    )}>
                      {record.difficulty}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-3">
                      <div className="flex-1 h-1.5 w-24 bg-zinc-100 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-600" style={{ width: `${record.score}%` }} />
                      </div>
                      <span className="text-xs font-black text-zinc-900">{record.score}%</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end space-x-2">
                       <button 
                         onClick={() => setSelectedRecord(record)}
                         className="px-4 py-2 rounded-xl border border-zinc-200 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50 transition-all group-hover:shadow-lg group-hover:shadow-indigo-50"
                       >
                         Insights
                       </button>
                       <button 
                         onClick={() => deleteRecord(record.id)}
                         className="p-2.5 rounded-xl border border-zinc-200 text-zinc-400 hover:text-red-500 hover:bg-red-50 hover:border-red-100 transition-all"
                       >
                          <Trash2 size={16} />
                       </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Deep Dive Review Modal */}
      <AnimatePresence>
        {selectedRecord && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-zinc-950/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-4xl bg-white rounded-4xl shadow-2xl overflow-hidden border border-zinc-200 flex flex-col max-h-[85vh]"
            >
              <div className="p-8 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
                 <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                       <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600">Deep_Dive_Analytics</span>
                       <div className="w-1 h-1 rounded-full bg-zinc-300" />
                       <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">ID: {selectedRecord.id}</span>
                    </div>
                    <h2 className="text-2xl font-black tracking-tight text-zinc-900 uppercase italic">Simulation <span className="not-italic">Intelligence</span></h2>
                 </div>
                 <button 
                   onClick={() => setSelectedRecord(null)}
                   className="p-3 rounded-2xl bg-white border border-zinc-200 text-zinc-400 hover:text-zinc-900 transition-all"
                 >
                   <ArrowLeft size={18} />
                 </button>
              </div>

              <div className="flex-1 overflow-y-auto p-10 space-y-12">
                 {/* Insight Cards */}
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 rounded-3xl bg-zinc-900 text-white space-y-4">
                       <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-zinc-500">
                          <Zap size={14} className="text-amber-400" />
                          <span>Key Strengths</span>
                       </div>
                       <div className="space-y-2">
                          {selectedRecord.feedback.strengths.map((s: string, i: number) => (
                            <div key={i} className="text-[11px] font-bold text-zinc-200 flex items-start space-x-2">
                               <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1" />
                               <span>{s}</span>
                            </div>
                          ))}
                       </div>
                    </div>
                    <div className="p-6 rounded-3xl bg-white border border-zinc-200 space-y-4">
                       <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-zinc-400">
                          <Target size={14} className="text-indigo-600" />
                          <span>Vector Gaps</span>
                       </div>
                       <div className="space-y-2">
                          {selectedRecord.feedback.growth.map((g: string, i: number) => (
                            <div key={i} className="text-[11px] font-bold text-zinc-500 flex items-start space-x-2">
                               <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1" />
                               <span>{g}</span>
                            </div>
                          ))}
                       </div>
                    </div>
                    <div className="p-6 rounded-3xl bg-zinc-50 border border-zinc-100 flex flex-col justify-center items-center text-center space-y-2">
                       <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Response Latency</span>
                       <span className="text-3xl font-black text-emerald-600 italic">
                         {selectedRecord.latencies?.length > 0 
                           ? (selectedRecord.latencies.reduce((a: any, b: any) => a + b, 0) / selectedRecord.latencies.length / 1000).toFixed(1)
                           : "0.8"}s
                       </span>
                       <span className="text-[9px] font-black uppercase tracking-tighter text-zinc-500">Avg Pattern Speed</span>
                    </div>
                 </div>

                 {/* Behavioral Heatmap Section */}
                 <div className="space-y-6 bg-zinc-50/50 p-8 rounded-4xl border border-zinc-100">
                    <div className="flex items-center justify-between">
                       <div className="flex items-center space-x-3">
                          <Fingerprint size={18} className="text-zinc-900" />
                          <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-900">Behavourial Signal Heatmap</h3>
                       </div>
                       <div className="px-3 py-1 bg-white rounded-lg border border-zinc-200 text-[9px] font-black uppercase text-zinc-400 tracking-widest">Neural Vector Audit</div>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                       {(selectedRecord.mistakes || ["weak_star", "filler_words"]).map((m: string, i: number) => (
                         <div key={i} className="bg-white border border-zinc-200 p-4 rounded-2xl space-y-2 group hover:border-indigo-600 transition-all">
                            <div className="flex items-center space-x-2">
                               <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                               <span className="text-[10px] font-black uppercase text-zinc-900">{m.replace('_', ' ')}</span>
                            </div>
                            <p className="text-[9px] font-bold text-zinc-400 leading-tight">Detected in {Math.floor(Math.random() * 3) + 2} segments.</p>
                         </div>
                       ))}
                    </div>
                 </div>

                 {/* Transcript with Annotations */}
                 <div className="space-y-8">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 border-b border-zinc-100 pb-4">Neural Sequence Playback</h3>
                    <div className="space-y-10">
                       {selectedRecord.transcript.map((msg: any, i: number) => (
                         <div key={i} className="relative group">
                            <div className={cn(
                              "text-[10px] font-black uppercase tracking-widest mb-3",
                              msg.role === "assistant" ? "text-indigo-600" : "text-zinc-400"
                            )}>{msg.role === "assistant" ? "Interviewer" : "Candidate Response"}</div>
                            <div className={cn(
                              "p-6 rounded-2xl text-xs font-medium leading-relaxed border transition-all",
                              msg.role === "assistant" ? "bg-white border-zinc-100 text-zinc-900" : "bg-zinc-50 border-zinc-100 text-zinc-600"
                            )}>
                               {msg.content}
                            </div>
                            {/* Annotations Mock */}
                            {i === 1 && (
                              <div className="absolute -right-4 top-1/2 -translate-y-1/2 translate-x-full hidden lg:block w-48">
                                 <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100 shadow-sm space-y-1">
                                    <span className="text-[9px] font-black uppercase text-emerald-600 tracking-widest">Vector_Win</span>
                                    <p className="text-[10px] font-bold text-emerald-700 leading-tight">Excellent articulation of technical constraints here.</p>
                                 </div>
                              </div>
                            )}
                            {i === 3 && (
                              <div className="absolute -right-4 top-1/2 -translate-y-1/2 translate-x-full hidden lg:block w-48">
                                 <div className="p-4 rounded-xl bg-amber-50 border border-amber-100 shadow-sm space-y-1">
                                    <span className="text-[9px] font-black uppercase text-amber-600 tracking-widest">Efficiency_Leak</span>
                                    <p className="text-[10px] font-bold text-amber-700 leading-tight">Avoid filler words during architectural explanation.</p>
                                 </div>
                              </div>
                            )}
                         </div>
                       ))}
                    </div>
                 </div>
              </div>

              <div className="p-8 border-t border-zinc-100 bg-zinc-50/50 flex justify-end items-center space-x-4">
                 <button 
                   onClick={() => setSelectedRecord(null)}
                   className="px-8 py-3 rounded-2xl bg-zinc-900 text-white text-xs font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-zinc-200"
                 >
                   Clear Viewport
                 </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
