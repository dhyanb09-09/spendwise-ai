import { NextResponse } from "next/server";
import { expensesStore } from "@/lib/store";

export async function GET() {
  return NextResponse.json(expensesStore);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { title, amount, category, type, date } = body;

    if (!title || !amount) {
      return NextResponse.json(
        { error: "Title and amount are required" },
        { status: 400 }
      );
    }

    const newExpense = {
      id: Date.now().toString(),
      title,
      amount: Number(amount),
      category: category || "Other",
      type: type === "income" ? "income" : "expense",
      date: date || new Date().toISOString().split("T")[0],
    };

    expensesStore.unshift(newExpense);
    return NextResponse.json(newExpense, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}