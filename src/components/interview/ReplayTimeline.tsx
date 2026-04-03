"use client";

import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import { motion } from "framer-motion";
import { Activity, Clock, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReplayTimelineProps {
  latencies: number[];
  className?: string;
}

export function ReplayTimeline({ latencies, className }: ReplayTimelineProps) {
  const data = latencies.map((l, i) => ({
    name: `Q${i + 1}`,
    latency: Math.round(l / 1000), // convert to seconds
    clarity: 70 + Math.random() * 20, // simulated clarity
  }));

  const avgLatency = latencies.length > 0 
    ? (latencies.reduce((a, b) => a + b, 0) / latencies.length / 1000).toFixed(1)
    : 0;

  return (
    <div className={cn("p-8 rounded-[3rem] bg-white border border-zinc-200 shadow-premium space-y-8 relative overflow-hidden", className)}>
      <div className="fine-grid absolute inset-0 opacity-10 pointer-events-none" />
      
      <div className="flex items-center justify-between relative z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Activity size={14} className="text-indigo-600" />
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400">Response Latency Vector</h3>
          </div>
          <p className="text-xl font-black text-zinc-900 italic">Neural <span className="not-italic uppercase">Timeline</span></p>
        </div>
        
        <div className="flex items-center space-x-4">
           <div className="flex flex-col items-end">
              <span className="text-[8px] font-black uppercase text-zinc-400">Avg Reflection</span>
              <span className="text-xs font-black text-indigo-600">{avgLatency}s</span>
           </div>
        </div>
      </div>

      <div className="h-[200px] w-full relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fontWeight: 'bold', fill: '#a1a1aa' }}
            />
            <YAxis hide />
            <Tooltip 
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-zinc-900 border border-zinc-800 p-3 rounded-xl shadow-2xl">
                      <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">{payload[0].payload.name}</p>
                      <p className="text-xs font-black text-white italic">{payload[0].value}s Latency</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area 
              type="monotone" 
              dataKey="latency" 
              stroke="#4f46e5" 
              strokeWidth={4}
              fillOpacity={1} 
              fill="url(#colorLatency)" 
              animationDuration={2000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center space-x-6 relative z-10">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-indigo-600" />
          <span className="text-[9px] font-black uppercase text-zinc-400 tracking-widest">Cognitive Processing</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-zinc-200" />
          <span className="text-[9px] font-black uppercase text-zinc-400 tracking-widest">Baseline Signal</span>
        </div>
      </div>
    </div>
  );
}
