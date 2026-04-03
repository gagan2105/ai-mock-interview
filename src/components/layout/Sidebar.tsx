"use client";

import { cn } from "@/lib/utils";
import { LayoutDashboard, PlayCircle, History, Settings, LogOut, Code2, BrainCircuit, User, FileText } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Home", href: "/dashboard", icon: LayoutDashboard },
  { name: "Profile", href: "/profile", icon: User },
  { name: "Practice", href: "/practice", icon: PlayCircle },
  { name: "History", href: "/history", icon: History },
  { name: "Resume", href: "/resume", icon: FileText },
];

interface SidebarProps {
  onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="px-6 py-8">
        <div className="flex items-center space-x-3 mb-10">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-100">
            <BrainCircuit size={18} />
          </div>
          <span className="font-bold text-lg tracking-tight text-zinc-900">CareerAgent</span>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-semibold transition-all",
                pathname === item.href 
                  ? "bg-zinc-100 text-zinc-900 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.03)]" 
                  : "text-zinc-400 hover:text-zinc-900 hover:bg-zinc-50"
              )}
            >
              <item.icon size={18} className={pathname === item.href ? "text-indigo-600" : "text-zinc-400"} />
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-auto px-6 py-6 border-t border-zinc-100">
        <div className="flex items-center justify-between group cursor-pointer p-2 rounded-xl hover:bg-zinc-50 transition-all">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-[10px] font-black text-zinc-600">
              JD
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-zinc-900 tracking-tight">John Dev</span>
              <span className="text-[10px] text-zinc-400 font-medium uppercase tracking-tighter">Pro Simulation</span>
            </div>
          </div>
          <LogOut size={12} className="text-zinc-400 group-hover:text-red-500 transition-colors" />
        </div>
      </div>
    </div>
  );
}
