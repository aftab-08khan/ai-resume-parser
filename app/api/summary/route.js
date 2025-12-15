import { NextResponse } from "next/server";
import { generateSummaryWithAI } from "@/lib/ai";

export async function POST(request) {
  try {
    const { results } = await request.json();

    if (!results || !Array.isArray(results)) {
      return NextResponse.json(
        { error: "Invalid results data" },
        { status: 400 }
      );
    }

    const summary = await generateSummaryWithAI(results);

    return NextResponse.json({
      success: true,
      summary,
    });
  } catch (error) {
    console.error("Summary API Error:", error);
    return NextResponse.json(
      { error: "Failed to generate summary" },
      { status: 500 }
    );
  }
}
