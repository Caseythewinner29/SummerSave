import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Loader2 } from "lucide-react";

export default function ExpenseForm({ onAdd }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description.trim() || !amount) return;
    setSaving(true);
    try {
      await onAdd({
        description: description.trim(),
        amount: parseFloat(amount),
        date,
      });
      setDescription("");
      setAmount("");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-sm font-semibold text-stone-700">Log New Expense</h2>
      <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto] sm:items-end">
        <div className="space-y-1.5">
          <Label htmlFor="expense-desc" className="text-xs text-stone-500">Where did you spend it?</Label>
          <Input
            id="expense-desc"
            placeholder="e.g. Coffee shop"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={saving}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="expense-amount" className="text-xs text-stone-500">Amount ($)</Label>
          <Input
            id="expense-amount"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={saving}
            className="sm:w-28"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="expense-date" className="text-xs text-stone-500">Date</Label>
          <Input
            id="expense-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            disabled={saving}
            className="sm:w-40"
          />
        </div>
      </div>
      <Button
        type="submit"
        disabled={saving || !description.trim() || !amount}
        className="mt-4 w-full bg-[#5F7161] text-white hover:bg-[#4F6052] sm:w-auto"
      >
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
        Add Expense
      </Button>
    </form>
  );
}