import React from "react";
import { cn } from "@/lib/utils";

// White cards with a single muted sage accent (muted clay only for the
// over-budget state). No gradients.
export default function StatCard({ label, value, sublabel, accent, icon: Icon }) {
  const danger = accent === "danger";
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-stone-500">{label}</p>
          <p className={cn("mt-2 text-3xl font-bold tracking-tight", danger ? "text-[#A15C4D]" : "text-stone-900")}>
            {value}
          </p>
          {sublabel && <p className="mt-1 text-xs text-stone-400">{sublabel}</p>}
        </div>
        {Icon && (
          <div className={cn("rounded-xl p-2", danger ? "bg-[#F3E9E5] text-[#A15C4D]" : "bg-[#E4E8E0] text-[#5F7161]")}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </div>
  );
}
