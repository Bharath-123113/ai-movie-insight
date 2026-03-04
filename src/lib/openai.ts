import Groq from "groq-sdk";

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY || "",
});

export interface SentimentResult {
  summary: string;
  sentiment: "positive" | "mixed" | "negative";
  reasons: string[];
}

export async function analyzeSentiment(
  title: string,
  plot: string,
  rating: string,
  actors: string
): Promise<SentimentResult> {
  const completion = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: `You are a movie analyst. Based on the following movie details, analyze the likely audience sentiment.

Movie: ${title}
Plot: ${plot}
IMDb Rating: ${rating}
Cast: ${actors}

Respond ONLY in this exact JSON format with no extra text or markdown:
{
  "summary": "2-3 sentence summary of what audiences think about this movie",
  "sentiment": "positive",
  "reasons": ["reason 1", "reason 2", "reason 3"]
}

sentiment must be exactly one of: positive, mixed, negative`,
      },
    ],
    temperature: 0.7,
    max_tokens: 500,
  });

  const text = completion.choices[0].message.content || "";
  const cleaned = text.replace(/```json|```/g, "").trim();
  const parsed = JSON.parse(cleaned);
  return parsed as SentimentResult;
}