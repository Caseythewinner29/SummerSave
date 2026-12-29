import React from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function EntryList({ entries, onDelete, deletingId }) {
  if (!entries || entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#D7E2F0] bg-[#F6F8FC] py-12 text-center">
        <p className="text-sm font-medium text-slate-400">No entries yet</p>
        <p className="mt-1 text-xs text-slate-400">Log your first income above to get started</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#D7E2F0] bg-[#F6F8FC] shadow-sm">
      <div className="divide-y divide-[#D7E2F0]">
        {entries.map((entry) => (
          <div key={entry.id} className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-[#EDF2F9]">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-800">{entry.description}</p>
              <p className="text-xs text-slate-400">
                {new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-emerald-600">
                +${Number(entry.amount).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-slate-400 hover:text-red-500 hover:bg-red-50"
                onClick={() => onDelete(entry.id)}
                disabled={deletingId === entry.id}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}