import React from "react";
import { Sparkles } from "lucide-react";

export function DemoBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-50 text-[#2563EB] border border-blue-200 ${className}`}
    >
      <Sparkles className="w-3 h-3" />
      <span>Interactive Product Demo – Sample Data</span>
    </span>
  );
}
