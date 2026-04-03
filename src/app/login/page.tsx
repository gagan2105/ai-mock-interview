"use client";

import { useState } from "react";
import { 
  BrainCircuit, 
  ArrowRight, 
  Code2, 
  Mail, 
  Lock,
  ChevronRight,
  ShieldCheck,
  Zap,
  Fingerprint
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("test@careeragent.ai");
  const [password, setPassword] = useState("password123");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock login delay
    setTimeout(() => {
      window.location.href = "/dashboard";
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/5 rounded-full blur-[120px]" />
        <div className="fine-grid absolute inset-0 opacity-20" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[440px] relative z-10"
      >
        {/* Logo Section */}
        <div className="flex flex-col items-center mb-10 space-y-4">
          <Link href="/" className="group relative">
            <div className="w-16 h-16 rounded-2xl bg-zinc-900 flex items-center justify-center text-white shadow-2xl group-hover:scale-110 transition-transform duration-500">
              <BrainCircuit size={32} />
            </div>
            <div className="absolute -inset-2 bg-zinc-900/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-black tracking-tighter text-zinc-900 uppercase italic">
              Strategy <span className="not-italic text-zinc-900">Substrate</span>
            </h1>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400">
              {isSignUp ? "Register Neural Identity" : "Initialize Neural Session"}
            </p>
          </div>
        </div>

        {/* Login Form Card */}
        <div className="bg-white border border-zinc-200 rounded-[2.5rem] p-10 shadow-premium relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
             <Fingerprint size={80} className="text-zinc-900" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">Vector_Email</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-zinc-900 transition-colors" size={18} />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="architect@neural.com"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl py-4 pl-12 pr-4 text-xs font-bold focus:outline-none focus:ring-4 focus:ring-zinc-900/5 focus:border-zinc-900 transition-all placeholder:text-zinc-300"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Pass_Key</label>
                  {!isSignUp && <a href="#" className="text-[9px] font-black uppercase tracking-widest text-zinc-400 hover:text-zinc-900 underline underline-offset-4">Reset?</a>}
                </div>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-zinc-900 transition-colors" size={18} />
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl py-4 pl-12 pr-4 text-xs font-bold focus:outline-none focus:ring-4 focus:ring-zinc-900/5 focus:border-zinc-900 transition-all placeholder:text-zinc-300"
                  />
                </div>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full py-4 rounded-2xl bg-zinc-900 text-white font-black text-sm hover:bg-black hover:scale-[1.02] active:scale-[0.98] shadow-2xl shadow-zinc-200 transition-all flex items-center justify-center space-x-3 group relative overflow-hidden"
            >
              {isLoading ? (
                <div className="flex space-x-1.5 items-center">
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              ) : (
                <>
                  <span>{isSignUp ? "Create Identity" : "Authorize Vector"}</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-zinc-100 space-y-6">
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-[9px] font-black uppercase tracking-widest text-zinc-400 relative z-10 italic">Secondary Auth</span>
              <div className="absolute top-1/2 left-0 w-full h-px bg-zinc-100" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center space-x-3 py-3 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-50 transition-all group">
                <Code2 size={18} className="text-zinc-400 group-hover:text-zinc-900" />
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 group-hover:text-zinc-900">GitHub</span>
              </button>
              <button className="flex items-center justify-center space-x-3 py-3 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-50 transition-all group">
                <div className="w-4 h-4 bg-red-400 rounded-full opacity-60 group-hover:opacity-100 transition-opacity" />
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 group-hover:text-zinc-900">Google</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-10 flex flex-col items-center space-y-4">
          <button 
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-[11px] font-bold text-zinc-400 italic"
          >
            {isSignUp ? "Already have an architecture? " : "Don't have an identity? "}
            <span className="text-zinc-900 underline underline-offset-4 decoration-2 decoration-zinc-900 not-italic">
              {isSignUp ? "Authorize Session" : "Build Identity"}
            </span>
          </button>
          <div className="flex items-center space-x-6">
             <div className="flex items-center space-x-1.5">
                <ShieldCheck size={12} className="text-emerald-500" />
                <span className="text-[8px] font-black uppercase tracking-widest text-zinc-400">Logic_Secure</span>
             </div>
             <div className="flex items-center space-x-1.5">
                <Zap size={12} className="text-amber-500" />
                <span className="text-[8px] font-black uppercase tracking-widest text-zinc-400">P99_Auth: 0.12ms</span>
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
