import { NextResponse } from "next/server";
import { expensesStore } from "@/lib/store";

export async function DELETE(_request, { params }) {
  const { id } = await params;
  const index = expensesStore.findIndex((item) => item.id === id);

  if (index === -1) {
    return NextResponse.json(
      { error: "Transaction not found" },
      { status: 404 }
    );
  }

  expensesStore.splice(index, 1);
  return NextResponse.json({ deleted: true, id });
}