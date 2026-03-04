import { NextRequest, NextResponse } from "next/server";
import { analyzeSentiment } from "@/lib/openai";

export async function POST(request: NextRequest) {
  try {
    // Get movie details from request body
    const body = await request.json();
    const { title, plot, rating, actors } = body;

    // Validate required fields
    if (!title || !plot || !rating || !actors) {
      return NextResponse.json(
        { error: "Missing required fields: title, plot, rating, actors" },
        { status: 400 }
      );
    }

    const result = await analyzeSentiment(title, plot, rating, actors);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Sentiment analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze sentiment" },
      { status: 500 }
    );
  }
}