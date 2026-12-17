"use client";

import { useExpenses } from "@/context/ExpenseContext";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";

export default function SummaryCards() {
  const { expenses } = useExpenses();

  const income = expenses
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const expense = expenses
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const balance = income - expense;

  const formatINR = (val) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center justify-between text-slate-500 text-sm mb-2">
          <span>Total Balance</span>
          <Wallet className="w-4 h-4 text-slate-700" />
        </div>
        <p className="text-2xl font-bold text-slate-900">{formatINR(balance)}</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center justify-between text-slate-500 text-sm mb-2">
          <span>Total Income</span>
          <TrendingUp className="w-4 h-4 text-emerald-600" />
        </div>
        <p className="text-2xl font-bold text-emerald-600">{formatINR(income)}</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center justify-between text-slate-500 text-sm mb-2">
          <span>Total Expenses</span>
          <TrendingDown className="w-4 h-4 text-rose-600" />
        </div>
        <p className="text-2xl font-bold text-rose-600">{formatINR(expense)}</p>
      </div>
    </div>
  );
}