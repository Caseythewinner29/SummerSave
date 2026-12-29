import React from "react";
import { cn } from "@/lib/utils";

export default function StatCard({ label, value, sublabel, accent, icon: Icon }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:shadow-lg",
        accent === "primary" && "bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-emerald-400/20",
        accent === "savings" && "bg-gradient-to-br from-sky-500 to-indigo-600 text-white border-sky-400/20",
        accent === "danger" && "bg-gradient-to-br from-rose-500 to-red-600 text-white border-rose-400/20",
        accent === "spendable" && "bg-[#F6F8FC] border-[#D7E2F0] text-slate-900",
        !accent && "bg-[#F6F8FC] border-[#D7E2F0] text-slate-900"
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className={cn("text-xs font-medium uppercase tracking-wider", accent === "spendable" || !accent ? "text-slate-500" : "text-white/70")}>
            {label}
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight">{value}</p>
          {sublabel && (
            <p className={cn("mt-1 text-xs", accent === "spendable" || !accent ? "text-slate-400" : "text-white/60")}>
              {sublabel}
            </p>
          )}
        </div>
        {Icon && (
          <div className={cn("rounded-xl p-2", accent === "spendable" || !accent ? "bg-[#EDF2F9]" : "bg-[#F6F8FC]/15")}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </div>
  );
}