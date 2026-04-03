"use client";

import { useState } from "react";
import { RoleSelection } from "@/components/interview/RoleSelection";
import { InterviewSession } from "@/components/interview/InterviewSession";
import { FeedbackDashboard } from "@/components/interview/FeedbackDashboard";
import { motion, AnimatePresence } from "framer-motion";

export default function PracticePage() {
  const [view, setView] = useState<"selection" | "session" | "feedback">("selection");
  const [config, setConfig] = useState({ role: "", difficulty: "", persona: "" });
  const [messages, setMessages] = useState<any[]>([]);
  const [latencies, setLatencies] = useState<number[]>([]);

  const handleStart = (role: string, difficulty: string, persona: string) => {
    setConfig({ role, difficulty, persona });
    setView("session");
  };

  const handleEnd = (finalMessages: any[], finalLatencies: number[]) => {
    setMessages(finalMessages);
    setLatencies(finalLatencies);
    setView("feedback");
  };

  const handleRestart = () => {
    setView("session");
  };

  const handleHome = () => {
    setView("selection");
  };

  return (
    <div className="relative min-h-full">
      <AnimatePresence mode="wait">
        {view === "selection" ? (
          <motion.div
            key="selection"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <RoleSelection onStart={handleStart} />
          </motion.div>
        ) : view === "session" ? (
          <motion.div
            key="session"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
          >
            <InterviewSession 
              role={config.role} 
              difficulty={config.difficulty} 
              persona={config.persona}
              onEnd={handleEnd}
            />
          </motion.div>
        ) : (
          <motion.div
            key="feedback"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <FeedbackDashboard 
              role={config.role} 
              difficulty={config.difficulty} 
              messages={messages}
              latencies={latencies}
              onRestart={handleRestart}
              onHome={handleHome}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
