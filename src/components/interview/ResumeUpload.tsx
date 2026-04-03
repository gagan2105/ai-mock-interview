"use client";

import { useState } from "react";
import { 
  FileText, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Search, 
  BrainCircuit,
  Upload,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface ResumeUploadProps {
  onSuccess: (data: any) => void;
  onSkip: () => void;
}

export function ResumeUpload({ onSuccess, onSkip }: ResumeUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async () => {
    if (!file) return;
    setIsLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await fetch("/api/resume-analyze", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Neural substrate extraction failed");
      
      const data = await res.json();
      onSuccess(data.summary);
    } catch (err: any) {
      console.error(err);
      setError("Failed to analyze resume. Using localized fallback.");
      setTimeout(() => onSkip(), 2000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-10 bg-white border border-zinc-200 rounded-5xl shadow-premium space-y-10 relative overflow-hidden">
      <div className="fine-grid absolute inset-0 opacity-10 pointer-events-none" />
      
      <div className="relative z-10 text-center space-y-4">
        <div className="w-20 h-20 rounded-4xl bg-indigo-600 text-white flex items-center justify-center mx-auto shadow-2xl shadow-indigo-200">
           <BrainCircuit size={40} />
        </div>
        <div>
          <h2 className="text-3xl font-black tracking-tighter text-zinc-900 uppercase italic">Neural_Scaffold</h2>
          <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Inject Resume for Personalized Simulation</p>
        </div>
      </div>

      <div className="relative z-10 space-y-6">
        <div className={cn(
          "relative group border-2 border-dashed rounded-4xl p-12 transition-all cursor-pointer",
          file ? "border-emerald-500 bg-emerald-50/10" : "border-zinc-200 hover:border-indigo-500 bg-zinc-50/50"
        )}>
          <input 
            type="file" 
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="absolute inset-0 opacity-0 cursor-pointer z-20"
          />
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-colors", file ? "bg-emerald-500 text-white" : "bg-white text-zinc-400 group-hover:text-indigo-600 shadow-sm")}>
               <Upload size={24} />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-black text-zinc-900">{file ? file.name : "Drop Resume substrate here"}</p>
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">PDF format supported (Max 5MB)</p>
            </div>
          </div>
        </div>

        {error && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-[10px] font-black text-red-500 uppercase tracking-widest">
            {error}
          </motion.p>
        )}

        <div className="flex flex-col space-y-4">
          <button 
            onClick={handleUpload}
            disabled={!file || isLoading}
            className="w-full py-5 rounded-2xl bg-zinc-900 text-white font-black text-sm hover:bg-black disabled:opacity-30 transition-all shadow-2xl flex items-center justify-center space-x-3 group"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <>
                <Sparkles size={18} fill="white" />
                <span className="uppercase italic tracking-tighter">Synthesize Career Signal</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
          
          <button 
            onClick={onSkip}
            disabled={isLoading}
            className="w-full py-4 text-[10px] font-black text-zinc-400 uppercase tracking-widest hover:text-zinc-900 transition-colors"
          >
            Skip to Generic Simulation
          </button>
        </div>
      </div>
    </div>
  );
}
