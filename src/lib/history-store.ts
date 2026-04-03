"use client";

import { useState, useEffect } from "react";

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
    const saved = localStorage.getItem("interview_history");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const saveRecord = (record: InterviewRecord) => {
    const newHistory = [record, ...history];
    setHistory(newHistory);
    localStorage.setItem("interview_history", JSON.stringify(newHistory));
  };

  const deleteRecord = (id: string) => {
    const newHistory = history.filter((r) => r.id !== id);
    setHistory(newHistory);
    localStorage.setItem("interview_history", JSON.stringify(newHistory));
  };

  return { history, saveRecord, deleteRecord };
}
