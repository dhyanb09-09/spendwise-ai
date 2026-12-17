import SummaryCards from "@/components/SummaryCards";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import { Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2">
            SpendWise AI
            <span className="inline-flex items-center gap-1 text-xs font-medium bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-full">
              <Sparkles className="w-3 h-3" /> Gemini Powered
            </span>
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Track daily income & expenses or type naturally to auto-fill with AI.
          </p>
        </div>
      </header>

      {/* Summary Cards */}
      <SummaryCards />

      {/* Main Grid: Form + Transactions List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5">
          <ExpenseForm />
        </div>
        <div className="lg:col-span-7">
          <ExpenseList />
        </div>
      </div>
    </main>
  );
}