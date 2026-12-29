import React, { useState, useEffect, useCallback } from "react";
import { localClient } from "@/api/localClient";
import { Wallet, Receipt, PiggyBank } from "lucide-react";
import StatCard from "@/components/StatCard";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import NavBar from "@/components/NavBar";

export default function Expenses() {
  const [incomeEntries, setIncomeEntries] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([{ name: "Savings", percentage: 10 }]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [income, exp, settingsList] = await Promise.all([
        localClient.entities.IncomeEntry.list("-date", 500),
        localClient.entities.ExpenseEntry.list("-date", 500),
        localClient.entities.Settings.list(),
      ]);
      setIncomeEntries(income || []);
      setExpenses(exp || []);
      if (settingsList && settingsList.length > 0) {
        const s = settingsList[0];
        if (s.categories) {
          setCategories(s.categories);
        } else if (s.savings_percentage != null) {
          setCategories([{ name: "Savings", percentage: s.savings_percentage }]);
        }
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const total = incomeEntries.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const allocatedPct = categories.reduce((sum, c) => sum + (Number(c.percentage) || 0), 0);
  const spendable = total * (1 - Math.min(allocatedPct, 100) / 100);
  const spent = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const remaining = spendable - spent;

  const handleAdd = async (data) => {
    await localClient.entities.ExpenseEntry.create(data);
    await loadData();
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await localClient.entities.ExpenseEntry.delete(id);
      setExpenses((prev) => prev.filter((e) => e.id !== id));
    } finally {
      setDeletingId(null);
    }
  };

  const fmt = (n) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F6F8FC] to-[#EDF2F9]">
      <div className="mx-auto max-w-3xl px-4 py-8 pb-24 sm:py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Spending</h1>
          <p className="mt-1 text-sm text-slate-500">Track what you spend and see what's left.</p>
        </div>

        {/* Stats */}
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <StatCard
            label="Spendable Budget"
            value={loading ? "—" : fmt(spendable)}
            sublabel="From your earnings"
            accent="spendable"
            icon={Wallet}
          />
          <StatCard
            label="Total Spent"
            value={loading ? "—" : fmt(spent)}
            sublabel={`${expenses.length} ${expenses.length === 1 ? "expense" : "expenses"}`}
            accent="danger"
            icon={Receipt}
          />
          <StatCard
            label="Remaining"
            value={loading ? "—" : fmt(remaining)}
            sublabel={remaining < 0 ? "Over budget" : "Left to spend"}
            accent={remaining < 0 ? "danger" : "savings"}
            icon={PiggyBank}
          />
        </div>

        {/* Expense form */}
        <div className="mb-6">
          <ExpenseForm onAdd={handleAdd} />
        </div>

        {/* Expense list */}
        <div>
          <h2 className="mb-3 text-sm font-semibold text-slate-700">Expense History</h2>
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#D7E2F0] border-t-emerald-600" />
            </div>
          ) : (
            <ExpenseList expenses={expenses} onDelete={handleDelete} deletingId={deletingId} />
          )}
        </div>
      </div>
      <NavBar />
    </div>
  );
}