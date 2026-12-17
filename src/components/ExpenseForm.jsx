"use client";

import { useState, useEffect } from "react";
import { useExpenses } from "@/context/ExpenseContext";
import { Sparkles, PlusCircle } from "lucide-react";

const CATEGORIES = [
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Entertainment",
  "Health",
  "Salary",
  "Other",
];

export default function ExpenseForm() {
  const { addExpense } = useExpenses();

  // AI Smart Fill input state
  const [aiInput, setAiInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");

  // Controlled form state
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    type: "expense",
    date: "",
  });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      date: prev.date || new Date().toISOString().split("T")[0],
    }));
  }, []);

  // Call Gemini API to auto-fill the form
  async function handleAiFill() {
    if (!aiInput.trim()) return;
    setAiLoading(true);
    setAiError("");

    try {
      const res = await fetch("/api/parse-expense", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: aiInput }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "AI parsing failed");

      setForm({
        title: data.title || "",
        amount: data.amount ? String(data.amount) : "",
        category: CATEGORIES.includes(data.category) ? data.category : "Other",
        type: data.type === "income" ? "income" : "expense",
        date: data.date || new Date().toISOString().split("T")[0],
      });
      setAiInput("");
    } catch (err) {
      setAiError(err.message);
    } finally {
      setAiLoading(false);
    }
  }

  // Handle manual submit
  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title || !form.amount) return;

    const ok = await addExpense(form);
    if (ok) {
      setForm({
        title: "",
        amount: "",
        category: "Food",
        type: "expense",
        date: new Date().toISOString().split("T")[0],
      });
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-5 text-slate-900">
      {/* AI Smart Fill Bar */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4">
        <label className="text-xs font-semibold text-indigo-700 uppercase tracking-wide flex items-center gap-1.5 mb-2">
          <Sparkles className="w-4 h-4" /> AI Smart Auto-Fill
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={aiInput}
            onChange={(e) => setAiInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAiFill();
              }
            }}
            placeholder='Try: "Spent 450 on Swiggy dinner yesterday"'
            className="flex-1 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 rounded-lg border border-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
          />
          <button
            type="button"
            onClick={handleAiFill}
            disabled={aiLoading}
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition"
          >
            {aiLoading ? "Parsing..." : "Auto-Fill"}
          </button>
        </div>
        {aiError && <p className="text-xs text-red-600 mt-2">{aiError}</p>}
      </div>

      {/* Controlled Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g., Swiggy Dinner"
            className="w-full px-3 py-2 text-slate-900 placeholder:text-slate-400 bg-white rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Amount (₹)</label>
          <input
            type="number"
            required
            min="1"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            placeholder="450"
            className="w-full px-3 py-2 text-slate-900 placeholder:text-slate-400 bg-white rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full px-3 py-2 text-slate-900 bg-white rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="w-full px-3 py-2 text-slate-900 bg-white rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="w-full px-3 py-2 text-slate-900 bg-white rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>

        <button
          type="submit"
          className="sm:col-span-2 flex items-center justify-center gap-2 w-full py-2.5 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition"
        >
          <PlusCircle className="w-4 h-4" /> Add Transaction
        </button>
      </form>
    </div>
  );
}