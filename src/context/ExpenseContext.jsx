"use client";

import { createContext, useContext, useState, useEffect } from "react";

const ExpenseContext = createContext();

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch expenses from the API on load
  useEffect(() => {
    async function fetchExpenses() {
      try {
        const res = await fetch("/api/expenses");
        if (!res.ok) throw new Error("Failed to load transactions");
        const data = await res.json();
        setExpenses(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchExpenses();
  }, []);

  // Add a new transaction
  async function addExpense(newExpense) {
    try {
      const res = await fetch("/api/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newExpense),
      });
      if (!res.ok) throw new Error("Failed to add transaction");
      const saved = await res.json();
      setExpenses((prev) => [saved, ...prev]);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  // Delete a transaction
  async function deleteExpense(id) {
    try {
      const res = await fetch(`/api/expenses/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete transaction");
      setExpenses((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <ExpenseContext.Provider
      value={{ expenses, loading, error, addExpense, deleteExpense }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error("useExpenses must be used inside an ExpenseProvider");
  }
  return context;
}