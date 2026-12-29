import React, { useState, useEffect, useCallback } from "react";
import { localClient } from "@/api/localClient";
import { Wallet, PiggyBank, TrendingUp } from "lucide-react";
import StatCard from "@/components/StatCard";
import EntryForm from "@/components/EntryForm";
import EntryList from "@/components/EntryList";
import AllocationSettings from "@/components/AllocationSettings";
import NavBar from "@/components/NavBar";

export default function Home() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [categories, setCategories] = useState([{ name: "Savings", percentage: 10 }]);
  const [settingsId, setSettingsId] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [entryList, settingsList] = await Promise.all([
        localClient.entities.IncomeEntry.list("-date", 500),
        localClient.entities.Settings.list(),
      ]);
      setEntries(entryList || []);
      if (settingsList && settingsList.length > 0) {
        const s = settingsList[0];
        if (s.categories) {
          setCategories(s.categories);
        } else if (s.savings_percentage != null) {
          setCategories([{ name: "Savings", percentage: s.savings_percentage }]);
        }
        setSettingsId(s.id);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const total = entries.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const allocations = categories.map((c) => ({
    name: c.name,
    amount: total * (Number(c.percentage) / 100),
    percentage: c.percentage,
  }));
  const allocated = allocations.reduce((sum, a) => sum + a.amount, 0);
  const spendable = total - allocated;

  const handleAdd = async (data) => {
    await localClient.entities.IncomeEntry.create(data);
    await loadData();
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await localClient.entities.IncomeEntry.delete(id);
      setEntries((prev) => prev.filter((e) => e.id !== id));
    } finally {
      setDeletingId(null);
    }
  };

  const handleSaveCategories = async (cats) => {
    setCategories(cats);
    if (settingsId) {
      await localClient.entities.Settings.update(settingsId, { categories: cats });
    } else {
      const created = await localClient.entities.Settings.create({ categories: cats });
      setSettingsId(created.id);
    }
  };

  const fmt = (n) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F6F8FC] to-[#EDF2F9]">
      <div className="mx-auto max-w-3xl px-4 py-8 pb-24 sm:py-12">
        {/* Header */}
        <div className="mb-8 flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Earnings</h1>
            <p className="mt-1 text-sm text-slate-500">Track every dollar you earn and save as you go.</p>
          </div>
          <AllocationSettings categories={categories} onSave={handleSaveCategories} />
        </div>

        {/* Stats */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            label="Total Earned"
            value={loading ? "—" : fmt(total)}
            sublabel={`${entries.length} ${entries.length === 1 ? "entry" : "entries"}`}
            accent="primary"
            icon={Wallet}
          />
          {allocations.map((a) => (
            <StatCard
              key={a.name}
              label={a.name}
              value={loading ? "—" : fmt(a.amount)}
              sublabel={`${a.percentage}% set aside`}
              accent="savings"
              icon={PiggyBank}
            />
          ))}
          <StatCard
            label="Spendable"
            value={loading ? "—" : fmt(spendable)}
            sublabel="Yours to use"
            accent="spendable"
            icon={TrendingUp}
          />
        </div>

        {/* Entry form */}
        <div className="mb-6">
          <EntryForm onAdd={handleAdd} />
        </div>

        {/* Entry list */}
        <div>
          <h2 className="mb-3 text-sm font-semibold text-slate-700">Income History</h2>
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#D7E2F0] border-t-emerald-600" />
            </div>
          ) : (
            <EntryList entries={entries} onDelete={handleDelete} deletingId={deletingId} />
          )}
        </div>
      </div>
      <NavBar />
    </div>
  );
}