"use client";

import { useHistory } from "@/lib/history-store";
import { 
  TrendingUp, 
  Target, 
  ArrowUpRight, 
  Play, 
  BrainCircuit, 
  ShieldCheck, 
  Zap, 
  Code2, 
  MessagesSquare,
  BarChart4,
  Flame,
  Award,
  Fingerprint,
  TrendingUp as TrendingIcon,
  Search,
  Sparkles,
  ChevronRight,
  TrendingDown
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar
} from "recharts";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { roles } from "@/components/interview/RoleSelection";

const mockChartData = [
  { name: "Mon", score: 65 },
  { name: "Tue", score: 58 },
  { name: "Wed", score: 72 },
  { name: "Thu", score: 68 },
  { name: "Fri", score: 84 },
  { name: "Sat", score: 79 },
  { name: "Sun", score: 82 },
];

export default function ProfilePage() {
  const { history } = useHistory();

  return (
    <div className="max-w-[1400px] mx-auto p-6 md:p-10 space-y-12 min-h-full pb-20">
      {/* Neural Identity Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-zinc-100">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Neural Identity Matrix</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-zinc-900 italic">Structural <span className="not-italic text-zinc-900">Profile</span></h1>
        </div>
        <div className="flex items-center space-x-3">
          <div className="px-6 py-3 bg-zinc-900 border border-zinc-900 rounded-2xl text-xs font-black text-white uppercase tracking-widest shadow-xl shadow-zinc-200">
            Efficiency Level: <span className="text-emerald-400 ml-2">84.2%</span>
          </div>
        </div>
      </section>

      {/* Analytics Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Core Growth Curve */}
        <div className="md:col-span-8 p-10 rounded-[2.5rem] bg-white border border-zinc-200 shadow-premium flex flex-col space-y-8 group relative overflow-hidden">
          <div className="fine-grid absolute inset-0 opacity-20 pointer-events-none" />
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-400 group-hover:bg-indigo-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-indigo-200 transition-all">
                <TrendingUp size={24} />
              </div>
              <div className="flex flex-col">
                 <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Growth Evolution</h3>
                 <span className="text-2xl font-black text-zinc-900 tracking-tight italic">Performance <span className="not-italic">Vector</span></span>
              </div>
            </div>
          </div>
          
          <div className="h-[320px] w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#a1a1aa', fontSize: 10, fontWeight: 'bold'}} dy={10} />
                <YAxis hide domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e4e4e7', borderRadius: '20px', fontSize: '10px', fontWeight: 'bold', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)' }}
                  cursor={{ stroke: '#e4e4e7', strokeWidth: 2 }}
                />
                <Area type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={4} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Competency Matrix Radar */}
        <div className="md:col-span-4 p-10 rounded-[2.5rem] bg-white border border-zinc-200 shadow-premium flex flex-col justify-between relative overflow-hidden">
          <div className="fine-grid absolute inset-0 opacity-10 pointer-events-none" />
          <div className="space-y-6 relative z-10">
             <div className="flex flex-col">
                <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Seniority Substrate</h3>
                <span className="text-2xl font-black text-zinc-900 tracking-tight italic">Competency <span className="not-italic">Array</span></span>
             </div>
             <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <RadarChart cx="50%" cy="50%" outerRadius="80%" data={[
                     { subject: 'Technical', A: 85, fullMark: 100 },
                     { subject: 'Clarity', A: 72, fullMark: 100 },
                     { subject: 'Confidence', A: 94, fullMark: 100 },
                     { subject: 'Structure', A: 68, fullMark: 100 },
                     { subject: 'Speed', A: 88, fullMark: 100 },
                   ]}>
                     <PolarGrid stroke="#f4f4f5" />
                     <PolarAngleAxis dataKey="subject" tick={{ fill: '#a1a1aa', fontSize: 10, fontWeight: 'bold' }} />
                     <Radar
                       name="Array"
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
        </div>

        {/* Efficiency Leaks Heatmap */}
        <div className="md:col-span-6 p-10 rounded-[2.5rem] bg-white border border-zinc-200 shadow-premium space-y-8">
           <div className="flex items-center justify-between">
              <div className="space-y-1">
                 <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Behavioral Substrate</h3>
                 <h4 className="text-2xl font-black italic tracking-tighter text-zinc-900 uppercase">Efficiency <span className="not-italic">Leaks</span></h4>
              </div>
              <TrendingDown size={22} className="text-red-500" />
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "Filler Words", val: "High", color: "text-red-600 bg-red-50 border-red-100", icon: Search },
                { label: "Logic Depth", val: "Optimal", color: "text-emerald-600 bg-emerald-50 border-emerald-100", icon: ShieldCheck },
                { label: "Vague Answer Pattern", val: "Moderate", color: "text-amber-600 bg-amber-50 border-amber-100", icon: TrendingIcon },
                { label: "Context Bias", val: "Low", color: "text-indigo-600 bg-indigo-50 border-indigo-100", icon: BrainCircuit },
              ].map((leak, idx) => (
                <div key={idx} className={cn("p-6 rounded-2xl border flex items-center justify-between group cursor-default", leak.color)}>
                   <div className="space-y-1">
                      <span className="text-[8px] font-black uppercase tracking-widest opacity-60">{leak.label}</span>
                      <p className="text-xs font-black">{leak.val}</p>
                   </div>
                   <leak.icon size={18} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
           </div>
        </div>

        {/* Outcome Prediction & Stability */}
        <div className="md:col-span-6 p-10 rounded-[2.5rem] bg-zinc-900 border border-zinc-800 text-white shadow-2xl space-y-10 relative overflow-hidden group">
           <div className="aura-glow opacity-30" />
           <div className="relative z-10 flex flex-col justify-between h-full">
              <div className="space-y-2">
                 <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Stability Index</h3>
                 <h4 className="text-3xl font-black italic tracking-tighter uppercase whitespace-nowrap">Career <span className="not-italic">Outcome Prediction</span></h4>
              </div>
              
              <div className="flex items-center space-x-12 py-6">
                 <div className="flex flex-col">
                    <span className="text-6xl font-black italic tracking-tighter text-indigo-400">84<span className="text-lg text-white/40 ml-1">%</span></span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">FAANG Readiness</span>
                 </div>
                 <div className="flex-1 space-y-4">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-emerald-400">
                       <span>Stability Increase</span>
                       <span>+14.2%</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                       <motion.div initial={{ width: 0 }} animate={{ width: '84%' }} className="h-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
                    </div>
                 </div>
              </div>

              <div className="bg-white/5 border border-white/5 rounded-2xl p-6 backdrop-blur-sm">
                 <p className="text-[11px] font-bold text-zinc-300 leading-relaxed italic">
                   "Current performance vectors indicate a 2.4x higher success probability for Senior Engineer roles compared to three cycles ago."
                 </p>
              </div>
           </div>
        </div>

        {/* Full Archive Substrate */}
        <div className="md:col-span-12 p-0 rounded-[2.5rem] bg-white border border-zinc-200 shadow-premium overflow-hidden group">
           <div className="px-10 py-8 border-b border-zinc-100 flex items-center justify-between">
              <div className="flex flex-col">
                 <div className="flex items-center space-x-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                   <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Neural Records</h3>
                 </div>
                 <span className="text-xl font-black text-zinc-900 tracking-tight italic uppercase">Simulation <span className="not-italic">Archive</span></span>
              </div>
              <Link href="/history" className="flex items-center space-x-2 px-6 py-2.5 bg-zinc-50 border border-zinc-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-indigo-600 hover:border-indigo-100 transition-all">
                 <span>Access All Vectors</span>
                 <ArrowUpRight size={14} />
              </Link>
           </div>
           
           <div className="overflow-x-auto">
             <table className="w-full text-left">
               <thead className="text-[10px] font-black text-zinc-400 uppercase border-b border-zinc-50 bg-zinc-50/50">
                 <tr>
                   <th className="px-10 py-5">Objective</th>
                   <th className="px-10 py-5">Efficiency</th>
                   <th className="px-10 py-5">Neural Date</th>
                   <th className="px-10 py-5 text-right">Status</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-zinc-50">
                 {history.length === 0 ? (
                   <tr>
                     <td colSpan={4} className="px-10 py-20 text-center text-sm text-zinc-400 font-bold italic tracking-tight">
                       Zero historical records detected in local memory substrate.
                     </td>
                   </tr>
                 ) : (
                   history.map((record) => (
                     <tr key={record.id} className="hover:bg-zinc-50/50 transition-all group/row cursor-pointer">
                       <td className="px-10 py-6">
                         <div className="flex flex-col">
                           <span className="text-sm font-black text-zinc-900 uppercase tracking-tight group-hover/row:text-indigo-600 transition-colors">{record.role}</span>
                           <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-tighter italic">Level: {record.difficulty}</span>
                         </div>
                       </td>
                       <td className="px-10 py-6">
                         <div className="flex items-center space-x-3">
                            <span className="text-sm font-black text-indigo-600 italic">{record.score}%</span>
                            <div className="h-1 w-16 bg-zinc-100 rounded-full overflow-hidden hidden sm:block">
                               <div className="h-full bg-indigo-600" style={{ width: `${record.score}%` }} />
                            </div>
                         </div>
                       </td>
                       <td className="px-10 py-6">
                         <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest italic">{record.date}</span>
                       </td>
                       <td className="px-10 py-6 text-right">
                         <span className="inline-flex px-4 py-1.5 bg-emerald-50 border border-emerald-100 text-[8px] font-black uppercase text-emerald-600 rounded-lg shadow-sm">Scanned</span>
                       </td>
                     </tr>
                   ))
                 )}
               </tbody>
             </table>
           </div>
        </div>

      </div>
    </div>
  );
}
