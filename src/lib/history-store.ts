"use client";

import { useState, useEffect, useMemo } from "react";

export interface InterviewRecord {
  id: string;
  role: string;
  difficulty: string;
  date: string;
  score: number;
  latencies: number[];
  mistakes: string[]; // e.g. ["weak_star", "filler_words", "vague_impact"]
  transcript: { role: string; content: string }[];
  isPressureMode?: boolean;
  feedback: {
    clarity: number;
    confidence: number;
    technical: number;
    strengths: string[];
    growth: string[];
  };
}

export interface Certificate {
  id: string;
  name: string;
  tier: "standard" | "elite" | "master";
  issuedDate: string;
  category: "Technical" | "Communication" | "Stability";
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  date: string;
  icon: string;
}

export function useHistory() {
  const [history, setHistory] = useState<InterviewRecord[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("interview_history");
      if (saved) {
        try {
          setHistory(JSON.parse(saved));
        } catch (e) {
          console.error("Failed to parse history", e);
        }
      }
    }
  }, []);

  const xp = useMemo(() => {
    return history.reduce((acc, curr) => acc + (curr.score * 5), 0);
  }, [history]);

  const level = useMemo(() => {
    if (xp < 500) return 0;
    if (xp < 1500) return 1;
    if (xp < 3000) return 2;
    if (xp < 5000) return 3;
    if (xp < 8000) return 4;
    return 5;
  }, [xp]);

  const certificates = useMemo(() => {
    const certs: Certificate[] = [];
    if (level >= 1) certs.push({ id: "arch-1", name: "Structural Substrate Tier 1", tier: "standard", issuedDate: "Auto-Generated", category: "Technical" });
    if (level >= 3) certs.push({ id: "arch-3", name: "Elite Architect Badge", tier: "elite", issuedDate: "Auto-Generated", category: "Technical" });
    if (history.some(h => h.score >= 95)) certs.push({ id: "perf-95", name: "Master Efficiency Cert", tier: "master", issuedDate: "Auto-Generated", category: "Stability" });
    if (history.some(h => h.isPressureMode && h.score >= 80)) certs.push({ id: "press-80", name: "High-Pressure Comms Expert", tier: "elite", issuedDate: "Auto-Generated", category: "Communication" });
    return certs;
  }, [level, history]);

  const milestones = useMemo(() => {
    const ms: Milestone[] = [];
    if (history.length > 0) ms.push({ id: "m1", title: "First Neural Contact", description: "Successfully initiated your first interview substrate.", date: history[history.length - 1].date, icon: "zap" });
    if (history.length >= 5) ms.push({ id: "m5", title: "Consistent Signal", description: "Cleared five unique simulation nodes.", date: "Completed", icon: "activity" });
    if (history.some(h => h.score > 90)) ms.push({ id: "m90", title: "Peak Efficiency reached", description: "Achieved a performance index over 90%.", date: "Archived", icon: "target" });
    return ms;
  }, [history]);

  const saveRecord = (record: InterviewRecord) => {
    setHistory(prev => {
      const updated = [record, ...prev];
      if (typeof window !== "undefined") {
        localStorage.setItem("interview_history", JSON.stringify(updated));
      }
      return updated;
    });
  };

  const deleteRecord = (id: string) => {
    setHistory(prev => {
      const updated = prev.filter((r) => r.id !== id);
      if (typeof window !== "undefined") {
        localStorage.setItem("interview_history", JSON.stringify(updated));
      }
      return updated;
    });
  };

  return { history, saveRecord, deleteRecord, xp, level, certificates, milestones };
}
