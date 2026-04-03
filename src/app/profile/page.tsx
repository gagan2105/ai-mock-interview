"use client";

import { useHistory } from "@/lib/history-store";
import { 
  TrendingUp, 
  Target, 
  ArrowUpRight, 
  BrainCircuit, 
  ShieldCheck, 
  Zap, 
  Code2, 
  Award,
  Fingerprint,
  Search,
  Sparkles,
  MapPin,
  Mail,
  Linkedin,
  Globe,
  Activity,
  Cpu,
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
  ResponsiveContainer
} from "recharts";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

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
  const { history, certificates, milestones, xp, level } = useHistory();

  // Mock User Identity Substrate
  const user = {
    name: "Nexus N",
    role: "Senior Fullstack Engineer",
    location: "Hyderabad, India",
    email: "vivekgupa3340@gmail.com",
    bio: "Engineering lead focused on high-fidelity AI substrates and scalable architectural patterns. Currently optimizing neural logic for career-critical simulations.",
    skills: ["React", "Next.js", "Node.js", "System Design"],
    availability: "OPEN_FOR_SIMULATION"
  };

  return (
    <div className="max-w-[1500px] mx-auto p-6 md:p-12 space-y-12 min-h-full pb-32">
      
      {/* 00: TOP_SUBSYTSEM: DOSSIER_HEADER */}
      <section className="flex flex-col md:flex-row gap-10 items-start">
        
        {/* Left: Identity Substrate */}
        <div className="w-full md:w-[400px] flex flex-col space-y-8">
           <div className="p-10 rounded-[3rem] bg-white border border-zinc-200 shadow-premium relative overflow-hidden group">
              <div className="fine-grid absolute inset-0 opacity-10" />
              <div className="relative z-10 space-y-8">
                 {/* Avatar Vector */}
                 <div className="relative w-32 h-32 mx-auto">
                    <div className="absolute inset-0 bg-indigo-500/20 blur-3xl rounded-full animate-pulse" />
                    <div className="relative w-full h-full rounded-full border-4 border-white bg-zinc-900 flex items-center justify-center shadow-2xl overflow-hidden group-hover:scale-105 transition-transform duration-500">
                       <BrainCircuit size={64} className="text-white opacity-40" />
                       <div className="absolute inset-0 bg-linear-to-t from-indigo-500/20 to-transparent" />
                    </div>
                 </div>

                 <div className="text-center space-y-2">
                    <h1 className="text-3xl font-black tracking-tight text-zinc-900 italic lowercase">{user.name}</h1>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">{user.role}</p>
                 </div>

                 <div className="h-px w-full bg-zinc-100" />

                 <div className="space-y-4">
                    <div className="flex items-center space-x-4 text-zinc-500 hover:text-zinc-900 transition-colors">
                       <Mail size={16} />
                       <span className="text-[11px] font-bold tracking-tight">{user.email}</span>
                    </div>
                    <div className="flex items-center space-x-4 text-zinc-500 hover:text-zinc-900 transition-colors">
                       <MapPin size={16} />
                       <span className="text-[11px] font-bold tracking-tight">{user.location}</span>
                    </div>
                    <div className="flex items-center space-x-4 text-zinc-500 hover:text-zinc-900 transition-colors">
                       <Globe size={16} />
                       <span className="text-[11px] font-bold tracking-tight">neural-agent.substrate/johndev</span>
                    </div>
                 </div>

                 <div className="bg-zinc-50 rounded-2xl p-6 border border-zinc-100">
                    <p className="text-[11px] font-bold text-zinc-500 leading-relaxed italic">
                      "{user.bio}"
                    </p>
                 </div>

                 <div className="flex flex-wrap gap-2">
                    {user.skills.map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-white border border-zinc-100 rounded-lg text-[9px] font-black uppercase text-zinc-400 shadow-sm">
                        {skill}
                      </span>
                    ))}
                 </div>
              </div>
           </div>

           {/* FAANG Readiness Score */}
           <div className="p-8 rounded-[2.5rem] bg-zinc-900 text-white shadow-2xl relative overflow-hidden group cursor-default">
              <div className="aura-glow opacity-30 group-hover:opacity-50 transition-opacity" />
              <div className="relative z-10 flex flex-col items-center space-y-4">
                 <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Stability Index</span>
                 <div className="text-6xl font-black italic tracking-tighter text-indigo-400">84<span className="text-xl text-white/20">%</span></div>
                 <span className="text-[10px] font-black uppercase tracking-widest text-white/40">FAANG READINESS</span>
              </div>
           </div>
        </div>

        {/* Right: Achievements Substrate */}
        <div className="flex-1 space-y-12">
           
           {/* Section 01: NEURAL_CERTIFICATIONS */}
           <div className="space-y-6">
              <div className="flex items-center justify-between">
                 <div className="space-y-1">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-600">Verification_Archive</h3>
                    <h2 className="text-2xl font-black tracking-tighter italic uppercase text-zinc-900">Neural <span className="not-italic">Certifications</span></h2>
                 </div>
                 <Award className="text-zinc-200" size={32} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                 {certificates.length === 0 ? (
                   <div className="col-span-full p-12 rounded-[2.5rem] border-2 border-dashed border-zinc-100 flex flex-col items-center justify-center space-y-2 opacity-40 italic">
                      <Award size={32} />
                      <span className="text-xs font-bold text-zinc-400">Zero active certifications detected.</span>
                   </div>
                 ) : (
                   certificates.map((cert) => (
                     <motion.div 
                       key={cert.id}
                       initial={{ opacity: 0, y: 10 }}
                       animate={{ opacity: 1, y: 0 }}
                       className="p-8 rounded-[2rem] bg-white border border-zinc-200 shadow-premium group hover:border-indigo-400 transition-all relative overflow-hidden"
                     >
                       <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                          <BrainCircuit size={48} />
                       </div>
                       <div className="space-y-6 relative z-10">
                          <div className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center",
                            cert.tier === "master" ? "bg-amber-100 text-amber-600" : 
                            cert.tier === "elite" ? "bg-indigo-100 text-indigo-600" : "bg-emerald-100 text-emerald-600"
                          )}>
                             <ShieldCheck size={20} />
                          </div>
                          <div className="space-y-1">
                             <h4 className="text-sm font-black text-zinc-900 uppercase tracking-tight leading-tight">{cert.name}</h4>
                             <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest">{cert.category}_DOMAIN</p>
                          </div>
                          <div className="h-px w-10 bg-zinc-100 group-hover:w-full transition-all duration-700" />
                          <div className="flex items-center justify-between">
                             <span className="text-[8px] font-black uppercase text-zinc-300">Level {level}</span>
                             <Sparkles size={12} className="text-zinc-200 group-hover:text-indigo-400 transition-colors" />
                          </div>
                       </div>
                     </motion.div>
                   ))
                 )}
              </div>
           </div>

           {/* Section 02: SIMULATION_MILESTONES */}
           <div className="space-y-6">
              <div className="flex items-center justify-between">
                 <div className="space-y-1">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-600">Event_Logs</h3>
                    <h2 className="text-2xl font-black tracking-tighter italic uppercase text-zinc-900">Completed <span className="not-italic">Challenges</span></h2>
                 </div>
                 <Activity className="text-zinc-200" size={32} />
              </div>

              <div className="space-y-4">
                 {milestones.length === 0 ? (
                   <div className="p-12 rounded-[2.5rem] border-2 border-dashed border-zinc-100 flex flex-col items-center justify-center space-y-2 opacity-40 italic">
                      <Target size={32} />
                      <span className="text-xs font-bold text-zinc-400">Zero milestones archived in local substrate.</span>
                   </div>
                 ) : (
                   milestones.map((m, idx) => (
                     <motion.div 
                       key={m.id}
                       initial={{ opacity: 0, x: -10 }}
                       animate={{ opacity: 1, x: 0 }}
                       transition={{ delay: idx * 0.1 }}
                       className="p-8 rounded-3xl bg-white border border-zinc-200 shadow-sm flex items-center space-x-8 group hover:bg-zinc-50 transition-all cursor-default"
                     >
                       <div className="w-14 h-14 rounded-2xl bg-zinc-100 flex items-center justify-center text-zinc-400 group-hover:bg-zinc-900 group-hover:text-white transition-all shadow-sm">
                          {m.icon === "zap" ? <Zap size={24} /> : m.icon === "target" ? <Target size={24} /> : <Activity size={24} />}
                       </div>
                       <div className="flex-1 space-y-1">
                          <h4 className="text-sm font-black text-zinc-900 uppercase tracking-tight">{m.title}</h4>
                          <p className="text-[11px] font-bold text-zinc-500 leading-tight italic">"{m.description}"</p>
                       </div>
                       <div className="text-right">
                          <span className="text-[9px] font-black text-zinc-300 uppercase tracking-widest">{m.date}</span>
                       </div>
                     </motion.div>
                   ))
                 )}
              </div>
           </div>

           {/* Section 03: GROWTH_DYNAMICS */}
           <div className="space-y-6">
              <div className="flex items-center justify-between">
                 <div className="space-y-1">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400">Growth_Architecture</h3>
                    <h2 className="text-2xl font-black tracking-tighter italic uppercase text-zinc-900">Performance <span className="not-italic">Vector</span></h2>
                 </div>
              </div>

              <div className="p-10 rounded-[3rem] bg-white border border-zinc-200 shadow-premium flex flex-col space-y-8 relative overflow-hidden">
                 <div className="fine-grid absolute inset-0 opacity-10 pointer-events-none" />
                 <div className="h-[280px] w-full relative z-10">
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
           </div>

        </div>
      </section>

      {/* Persistence Controls */}
      <footer className="pt-20 flex flex-col md:flex-row items-center justify-between gap-8 border-t border-zinc-100">
         <div className="flex items-center space-x-6">
            <div className="flex flex-col">
               <span className="text-[10px] font-black uppercase text-zinc-400 mb-1">XP_ACCUMULATED</span>
               <span className="text-2xl font-black italic tracking-tighter text-zinc-900">{xp} <span className="text-xs text-zinc-300">/ 15,000</span></span>
            </div>
            <div className="w-px h-10 bg-zinc-100" />
            <div className="flex flex-col">
               <span className="text-[10px] font-black uppercase text-zinc-400 mb-1">SIM_NODES_CLEARED</span>
               <span className="text-2xl font-black italic tracking-tighter text-zinc-900">{history.length}</span>
            </div>
         </div>

         <div className="flex items-center space-x-4">
            <Link href="/history" className="px-8 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl text-[11px] font-black uppercase tracking-widest text-zinc-500 hover:text-zinc-900 hover:bg-white transition-all shadow-sm">
               Simulation Archive
            </Link>
            <Link href="/practice" className="px-10 py-4 bg-zinc-900 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-zinc-200 group flex items-center space-x-2">
               <span>Initialize Simulation</span>
               <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
         </div>
      </footer>
    </div>
  );
}
