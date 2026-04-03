"use client";

import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Play, 
  BrainCircuit, 
  ShieldCheck, 
  Zap, 
  BarChart4, 
  Code2, 
  MessagesSquare,
  Globe,
  ChevronRight,
  Database,
  Cpu
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const Nav = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-zinc-100 h-16 flex items-center justify-between px-6 md:px-12">
    <div className="flex items-center space-x-3">
      <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center text-white shadow-lg shadow-zinc-200">
        <BrainCircuit size={20} />
      </div>
      <span className="font-extrabold text-xl tracking-tight text-zinc-900 uppercase italic">Career<span className="not-italic">Agent</span></span>
    </div>
    
    <div className="hidden md:flex items-center space-x-8 text-[10px] font-black uppercase tracking-widest text-zinc-400">
      <Link href="#features" className="hover:text-zinc-900 transition-colors">Platform</Link>
      <Link href="#solutions" className="hover:text-zinc-900 transition-colors">Solutions</Link>
      <Link href="#enterprise" className="hover:text-zinc-900 transition-colors">Enterprise</Link>
      <Link href="#pricing" className="hover:text-zinc-900 transition-colors">Pricing</Link>
    </div>

    <div className="flex items-center space-x-4">
      <Link href="/login" className="text-[10px] font-black uppercase tracking-widest text-zinc-900 px-4 py-2 hover:bg-zinc-50 rounded-lg transition-colors">Log in</Link>
      <Link href="/login" className="bg-zinc-900 text-white text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-xl shadow-xl shadow-zinc-100 hover:bg-black hover:-translate-y-0.5 transition-all active:translate-y-0 flex items-center space-x-2">
        <span>Get Started</span>
        <ArrowRight size={14} />
      </Link>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-white">
    <div className="aura-glow" />
    <div className="max-w-7xl mx-auto px-6 text-center space-y-8 relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="inline-flex items-center space-x-2 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-full"
      >
        <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
        <span className="text-[10px] font-black uppercase tracking-widest text-indigo-700 italic">Neural Intelligence V3.0</span>
      </motion.div>
      
      <motion.h1 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="text-5xl md:text-7xl lg:text-8xl font-black text-zinc-900 tracking-[-0.03em] leading-[0.9] max-w-5xl mx-auto uppercase italic"
      >
        Precision AI <br className="hidden md:block" />
        Career <span className="text-indigo-600 not-italic uppercase">Evolution.</span>
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-lg md:text-xl text-zinc-500 font-medium max-w-2xl mx-auto leading-relaxed"
      >
        Transform your interview performance with high-fidelity simulations, real-time code analysis, and multi-dimensional growth metrics.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <Link href="/login" className="w-full sm:w-auto bg-zinc-900 text-white text-lg font-black italic px-8 py-4 rounded-2xl shadow-2xl shadow-zinc-200 hover:bg-black hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-3 uppercase tracking-tighter">
          <span>Initialize Platform</span>
          <ArrowRight size={20} />
        </Link>
        <Link href="#" className="w-full sm:w-auto bg-white border-2 border-zinc-100 text-zinc-900 text-lg font-black italic px-8 py-4 rounded-2xl hover:bg-zinc-50 transition-all flex items-center justify-center space-x-3 group uppercase tracking-tighter">
          <Play size={20} className="text-zinc-900 fill-zinc-900 group-hover:scale-110 transition-transform" />
          <span>Watch Simulation</span>
        </Link>
      </motion.div>

      {/* Hero Mockup */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8, ease: "circOut" }}
        className="pt-20 perspective-[2000px]"
      >
        <div className="relative max-w-6xl mx-auto rounded-4xl border border-zinc-200 bg-white p-2 shadow-2xl overflow-hidden shadow-zinc-200 rotate-x-[5deg] origin-top">
          <div className="rounded-3xl border border-zinc-100 bg-zinc-50 aspect-video overflow-hidden flex items-center justify-center">
            <div className="w-full h-full p-4 bg-zinc-900 border border-zinc-800 rounded-xl flex flex-col space-y-4">
              <div className="h-4 w-full bg-zinc-800 rounded-full animate-pulse" />
              <div className="flex-1 flex space-x-4">
                 <div className="w-1/3 bg-zinc-800 rounded-lg animate-pulse" />
                 <div className="flex-1 bg-zinc-800 rounded-lg animate-pulse" />
              </div>
            </div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center bg-black/5 backdrop-blur-[1px] pointer-events-none">
             <div className="bg-white/90 border border-white px-6 py-3 rounded-2xl shadow-xl font-black text-sm tracking-tight flex items-center space-x-2">
                <Code2 size={16} className="text-indigo-600" />
                <span>Simulation Dashboard v3.0</span>
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const Features = () => (
  <section id="features" className="py-32 bg-zinc-50 fine-grid border-y border-zinc-100">
    <div className="max-w-7xl mx-auto px-6 space-y-20">
      <div className="text-center space-y-4">
        <h2 className="text-[10px] font-black uppercase tracking-widest text-indigo-600">Cognitive Substrate</h2>
        <h3 className="text-4xl md:text-6xl font-black text-zinc-900 tracking-tighter uppercase italic">Total Technical <br /> <span className="not-italic text-indigo-600">Mastery.</span></h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 p-10 rounded-4xl bg-white border border-zinc-200 flex flex-col justify-between h-[500px] shadow-premium group relative overflow-hidden">
          <div className="fine-grid absolute inset-0 opacity-10" />
          <div className="space-y-4 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-white scale-110 group-hover:rotate-6 transition-transform shadow-xl shadow-zinc-200">
              <Database size={24} />
            </div>
            <h4 className="text-3xl font-black text-zinc-900 tracking-tight italic uppercase">Adaptive <span className="not-italic">Neural Simulation</span></h4>
            <p className="text-zinc-500 font-medium max-w-sm leading-relaxed">
              Our models adapt in real-time to your confidence and technical vectors, shifting difficulty dynamically like a real Senior lead.
            </p>
          </div>
          <div className="relative mt-8 h-48 bg-zinc-50 rounded-2xl border border-zinc-100 overflow-hidden p-6 font-mono text-[11px] text-zinc-400">
            <div className="animate-pulse space-y-2">
              <div className="text-indigo-600 font-bold">$ INITIALIZING_NEURAL_VECTOR...</div>
              <div>&gt; analyzing response tokens</div>
              <div>&gt; difficulty curve: adjusted +12.5%</div>
              <div>&gt; technical depth: optimized</div>
            </div>
          </div>
        </div>

        <div className="md:col-span-4 p-8 rounded-4xl bg-indigo-600 text-white flex flex-col justify-between h-[500px] shadow-2xl shadow-indigo-100 active:scale-[0.98] transition-all group overflow-hidden">
          <div className="aura-glow opacity-30" />
          <div className="space-y-4 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Zap size={20} />
            </div>
            <h4 className="text-2xl font-black tracking-tight leading-tight italic uppercase">Instant <br /> Logic Review</h4>
            <p className="text-white/60 text-sm leading-relaxed font-medium">
              Real-time analysis of your architectural decisions and logic security vectors.
            </p>
          </div>
          <div className="bg-white/10 rounded-2xl p-4 border border-white/10 group-hover:bg-white/20 transition-all relative z-10">
             <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest mb-3">
               <ShieldCheck size={14} />
               <span>Architecture Audit</span>
             </div>
             <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} whileInView={{ width: '88%' }} className="h-full bg-white" />
             </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-white pt-32 pb-20 border-t border-zinc-100">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="space-y-6">
           <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center text-white">
              <BrainCircuit size={20} />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-zinc-900 uppercase italic">Career<span className="not-italic">Agent</span></span>
          </div>
          <p className="text-sm text-zinc-500 leading-relaxed max-w-xs font-medium">
            Next-generation career performance platform powered by precision artificial intelligence.
          </p>
        </div>

        {[
          { title: "Platform", links: ["Features", "Dashboard", "Integrations", "API"] },
          { title: "Company", links: ["About", "Careers", "Security", "Privacy"] },
          { title: "Resources", links: ["Documentation", "Case Studies", "Neural Blog", "Community"] },
        ].map((sec, i) => (
          <div key={i} className="space-y-6">
            <h5 className="text-[10px] font-black uppercase tracking-widest text-zinc-900">{sec.title}</h5>
            <ul className="space-y-3">
              {sec.links.map((link, j) => (
                <li key={j}>
                  <Link href="#" className="text-[11px] text-zinc-400 hover:text-zinc-900 transition-colors font-bold uppercase tracking-tight">{link}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-zinc-100 gap-6">
        <p className="text-[9px] font-black uppercase tracking-widest text-zinc-400">© 2026 Engineering Agents Corp. All rights reserved.</p>
        <div className="flex items-center space-x-8 text-[9px] font-black uppercase tracking-widest text-zinc-400">
           <Link href="#" className="hover:text-zinc-900 transition-colors underline underline-offset-4 decoration-zinc-100">Twitter / X</Link>
           <Link href="#" className="hover:text-zinc-900 transition-colors underline underline-offset-4 decoration-zinc-100">GitHub</Link>
           <Link href="#" className="hover:text-zinc-900 transition-colors underline underline-offset-4 decoration-zinc-100">LinkedIn</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default function LandingPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <Hero />
      <Features />
      {/* Logos Row */}
      <div className="bg-white py-12 border-b border-zinc-100 overflow-hidden">
         <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-center space-x-12 opacity-30 grayscale saturate-0 overflow-x-hidden whitespace-nowrap">
               <span className="text-xl font-black tracking-tighter">VERCEL</span>
               <span className="text-xl font-black tracking-tighter italic">COINBASE</span>
               <span className="text-xl font-black tracking-tighter">STRIPE</span>
               <span className="text-xl font-black tracking-tighter italic font-serif underline underline-offset-4 decoration-2">LINEAR</span>
               <span className="text-xl font-black tracking-tighter uppercase font-mono tracking-widest">NOTION</span>
               <span className="text-xl font-black tracking-tighter">PLANETSCALE</span>
            </div>
         </div>
      </div>
      <Footer />
    </div>
  );
}
