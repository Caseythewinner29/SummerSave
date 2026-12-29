import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Loader2 } from "lucide-react";

export default function EntryForm({ onAdd }) {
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
    <form onSubmit={handleSubmit} className="rounded-2xl border border-[#D7E2F0] bg-[#F6F8FC] p-5 shadow-sm">
      <h2 className="mb-4 text-sm font-semibold text-slate-700">Log New Income</h2>
      <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto] sm:items-end">
        <div className="space-y-1.5">
          <Label htmlFor="description" className="text-xs text-slate-500">What did you do?</Label>
          <Input
            id="description"
            placeholder="e.g. WSD tips"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={saving}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="amount" className="text-xs text-slate-500">Amount ($)</Label>
          <Input
            id="amount"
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
          <Label htmlFor="date" className="text-xs text-slate-500">Date</Label>
          <Input
            id="date"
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
        className="mt-4 w-full bg-emerald-600 text-white hover:bg-emerald-700 sm:w-auto"
      >
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
        Add to Total
      </Button>
    </form>
  );
}