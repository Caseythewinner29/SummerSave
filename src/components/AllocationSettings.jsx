import React, { useState, useEffect } from "react";
import { Settings as SettingsIcon, Plus, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AllocationSettings({ categories, onSave }) {
  const [open, setOpen] = useState(false);
  const [local, setLocal] = useState(categories || []);

  useEffect(() => {
    setLocal(categories || []);
  }, [categories]);

  const updateCategory = (index, field, value) => {
    setLocal((prev) =>
      prev.map((c, i) => (i === index ? { ...c, [field]: value } : c))
    );
  };

  const addCategory = () => {
    setLocal((prev) => [...prev, { name: "", percentage: 0 }]);
  };

  const removeCategory = (index) => {
    setLocal((prev) => prev.filter((_, i) => i !== index));
  };

  const totalPct = local.reduce((sum, c) => sum + (Number(c.percentage) || 0), 0);
  const remaining = Math.max(0, 100 - totalPct);

  const handleSave = () => {
    const cleaned = local
      .filter((c) => c.name.trim() && Number(c.percentage) >= 0)
      .map((c) => ({ name: c.name.trim(), percentage: Number(c.percentage) || 0 }));
    onSave(cleaned);
    setOpen(false);
  };

  const overBudget = totalPct > 100;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-600 transition-colors hover:bg-stone-50">
          <SettingsIcon className="h-3.5 w-3.5" />
          Allocations
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Allocation Settings</DialogTitle>
        </DialogHeader>
        <p className="text-xs text-stone-500">
          Define what to do with your earnings. Each category takes its percentage of your total.
        </p>

        <div className="space-y-3">
          {local.map((cat, index) => (
            <div key={index} className="flex items-end gap-2">
              <div className="flex-1 space-y-1">
                <Label className="text-xs text-stone-400">Category</Label>
                <Input
                  placeholder="e.g. Invest"
                  value={cat.name}
                  onChange={(e) => updateCategory(index, "name", e.target.value)}
                />
              </div>
              <div className="w-20 space-y-1">
                <Label className="text-xs text-stone-400">%</Label>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  value={cat.percentage}
                  onChange={(e) => updateCategory(index, "percentage", e.target.value)}
                />
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 shrink-0 text-stone-400 hover:text-[#A15C4D] hover:bg-[#F3E9E5]"
                onClick={() => removeCategory(index)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}

          {local.length === 0 && (
            <p className="py-4 text-center text-xs text-stone-400">No categories yet — add one below.</p>
          )}

          <Button variant="outline" size="sm" onClick={addCategory} className="w-full border-dashed">
            <Plus className="h-4 w-4" />
            Add Category
          </Button>
        </div>

        <div className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium ${overBudget ? "bg-[#F3E9E5] text-[#A15C4D]" : "bg-stone-100 text-stone-600"}`}>
          <span>Allocated: {totalPct}%</span>
          <span>{overBudget ? "Over 100% — reduce some" : `${remaining}% spendable`}</span>
        </div>

        <DialogFooter>
          <Button onClick={handleSave} className="bg-[#5F7161] hover:bg-[#4F6052] text-white">
            Save Categories
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}