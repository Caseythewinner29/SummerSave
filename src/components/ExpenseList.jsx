import React from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ExpenseList({ expenses, onDelete, deletingId }) {
  if (!expenses || expenses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-200 bg-white py-12 text-center">
        <p className="text-sm font-medium text-stone-400">No expenses yet</p>
        <p className="mt-1 text-xs text-stone-400">Log what you spend above to track it</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      <div className="divide-y divide-stone-100">
        {expenses.map((entry) => (
          <div key={entry.id} className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-stone-50">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-stone-800">{entry.description}</p>
              <p className="text-xs text-stone-400">
                {new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-[#A15C4D]">
                -${Number(entry.amount).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-stone-400 hover:text-[#A15C4D] hover:bg-[#F3E9E5]"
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