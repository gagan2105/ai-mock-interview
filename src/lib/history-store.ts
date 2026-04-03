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
  feedback: {
    clarity: number;
    confidence: number;
    technical: number;
    strengths: string[];
    growth: string[];
  };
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

  return { history, saveRecord, deleteRecord, xp, level };
}
