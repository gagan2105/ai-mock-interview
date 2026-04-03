"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Play, RotateCcw, Share2, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

// Dynamically import Monaco to prevent SSR issues
const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

interface CodeEditorProps {
  language: string;
  defaultValue: string;
}

export function CodeEditor({ language, defaultValue }: CodeEditorProps) {
  const [theme, setTheme] = useState("vs-dark");

  return (
    <div className="flex flex-col h-full bg-[#1e1e1e] rounded-xl overflow-hidden border border-border/50 shadow-2xl">
      {/* Editor Header */}
      <div className="h-12 bg-[#252526] border-b border-border/10 flex items-center justify-between px-4">
        <div className="flex items-center space-x-3">
          <div className="flex space-x-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
          </div>
          <span className="text-[11px] font-medium uppercase tracking-widest text-muted/40 ml-2">
            main.{language === "javascript" ? "js" : language === "python" ? "py" : "cpp"}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-1.5 text-muted hover:text-primary transition-colors hover:bg-white/5 rounded-md">
            <RotateCcw size={14} />
          </button>
          <button className="p-1.5 text-muted hover:text-emerald-400 transition-colors hover:bg-white/5 rounded-md flex items-center space-x-1.5">
            <Play size={14} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Run</span>
          </button>
        </div>
      </div>

      {/* Actual Editor */}
      <div className="flex-1 min-h-0">
        <MonacoEditor
          height="100%"
          language={language}
          theme={theme}
          value={defaultValue}
          options={{
            fontSize: 14,
            minimap: { enabled: false },
            lineNumbers: "on",
            roundedSelection: true,
            scrollBeyondLastLine: false,
            readOnly: false,
            automaticLayout: true,
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            padding: { top: 16, bottom: 16 },
          }}
        />
      </div>

      {/* Terminal Placeholder */}
      <div className="h-24 bg-[#1e1e1e] border-t border-border/10">
        <div className="flex items-center px-4 py-1.5 bg-[#252526] text-muted space-x-2 border-b border-border/5">
          <Terminal size={12} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Output</span>
        </div>
        <div className="p-4 font-mono text-[11px] text-muted/60">
          $ Pending AI code analysis...
        </div>
      </div>
    </div>
  );
}
