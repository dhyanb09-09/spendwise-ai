import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(request) {
  try {
    const { text } = await request.json();
    if (!text || !text.trim()) {
      return NextResponse.json(
        { error: "Please enter a sentence to parse" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is missing in .env.local" },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });
    const today = new Date().toISOString().split("T")[0];

    const prompt = `Extract transaction details from this sentence: "${text}".
Today's date is ${today}.
Return ONLY valid JSON with these exact keys (no markdown fences, no extra text):
{
  "title": "short description",
  "amount": number,
  "category": "Food" | "Transport" | "Shopping" | "Bills" | "Entertainment" | "Health" | "Salary" | "Other",
  "type": "expense" | "income",
  "date": "YYYY-MM-DD"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    const raw = response.text
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const parsed = JSON.parse(raw);
    return NextResponse.json(parsed);
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to parse expense with AI" },
      { status: 500 }
    );
  }
}