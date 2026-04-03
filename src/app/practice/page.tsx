"use client";

import { useState } from "react";
import { RoleSelection } from "@/components/interview/RoleSelection";
import { InterviewSession } from "@/components/interview/InterviewSession";
import { FeedbackDashboard } from "@/components/interview/FeedbackDashboard";
import { ResumeUpload } from "@/components/interview/ResumeUpload";
import { motion, AnimatePresence } from "framer-motion";

export default function PracticePage() {
  const [view, setView] = useState<"selection" | "resume" | "session" | "feedback">("selection");
  const [config, setConfig] = useState({ role: "", difficulty: "", persona: "" });
  const [resumeData, setResumeData] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [latencies, setLatencies] = useState<number[]>([]);
  const [isPressureMode, setIsPressureMode] = useState(false);

  const handleStart = (role: string, difficulty: string, persona: string) => {
    setConfig({ role, difficulty, persona });
    setView("resume");
  };

  const handleResumeSuccess = (data: any) => {
    setResumeData(data);
    setView("session");
  };

  const handleSkipResume = () => {
    setResumeData(null);
    setView("session");
  };

  const handleEnd = (finalMessages: any[], finalLatencies: number[], finalPressureMode: boolean) => {
    setMessages(finalMessages);
    setLatencies(finalLatencies);
    setIsPressureMode(finalPressureMode);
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
        ) : view === "resume" ? (
          <motion.div
            key="resume"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="py-20"
          >
            <ResumeUpload onSuccess={handleResumeSuccess} onSkip={handleSkipResume} />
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
              resumeData={resumeData}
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
              isPressureMode={isPressureMode}
              onRestart={handleRestart}
              onHome={handleHome}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
