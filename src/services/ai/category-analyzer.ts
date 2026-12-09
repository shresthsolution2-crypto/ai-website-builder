import {
  categoryAnalysisInputSchema,
  categoryAnalysisResultSchema,
} from "@/schemas/ai";
import type {
  BusinessCategory,
  CategoryAnalysisInput,
  CategoryAnalysisResult,
} from "@/types/ai";

const CATEGORY_KEYWORDS: Record<BusinessCategory, string[]> = {
  restaurant: [
    "restaurant",
    "cafe",
    "bistro",
    "kitchen",
    "dining",
    "food",
    "menu",
    "chef",
    "bakery",
    "coffee",
    "pizza",
    "grill",
    "bar",
    "catering",
  ],
  healthcare: [
    "clinic",
    "hospital",
    "medical",
    "health",
    "dental",
    "doctor",
    "therapy",
    "wellness",
    "care",
    "pharmacy",
    "physio",
    "pediatric",
    "diagnostics",
    "patient",
  ],
  agency: [
    "agency",
    "digital",
    "marketing",
    "design",
    "studio",
    "branding",
    "software",
    "web",
    "seo",
    "consulting",
    "creative",
    "media",
    "development",
    "strategy",
  ],
};

function analyzeWithKeywords(
  input: CategoryAnalysisInput
): CategoryAnalysisResult {
  const text = `${input.businessName} ${input.description}`.toLowerCase();

  const scores: Record<BusinessCategory, string[]> = {
    restaurant: [],
    healthcare: [],
    agency: [],
  };

  for (const category of Object.keys(CATEGORY_KEYWORDS) as BusinessCategory[]) {
    for (const keyword of CATEGORY_KEYWORDS[category]) {
      if (text.includes(keyword)) {
        scores[category].push(keyword);
      }
    }
  }

  let bestCategory: BusinessCategory = "agency";
  let bestMatches: string[] = scores.agency;

  if (scores.restaurant.length >= bestMatches.length && scores.restaurant.length > 0) {
    bestCategory = "restaurant";
    bestMatches = scores.restaurant;
  }
  if (scores.healthcare.length > bestMatches.length) {
    bestCategory = "healthcare";
    bestMatches = scores.healthcare;
  }

  const confidence =
    bestMatches.length > 0
      ? Math.min(0.95, 0.6 + bestMatches.length * 0.08)
      : 0.55;

  return categoryAnalysisResultSchema.parse({
    category: bestCategory,
    confidence: Number(confidence.toFixed(2)),
    reasoning:
      bestMatches.length > 0
        ? `Matched ${bestCategory} indicators: ${bestMatches.join(", ")}.`
        : `No strong category keywords found; defaulted to ${bestCategory}.`,
    suggestedKeywords:
      bestMatches.length > 0
        ? bestMatches.slice(0, 5)
        : CATEGORY_KEYWORDS[bestCategory].slice(0, 5),
  });
}

export async function analyzeBusinessCategory(
  rawInput: CategoryAnalysisInput
): Promise<CategoryAnalysisResult> {
  const input = categoryAnalysisInputSchema.parse(rawInput);

  if (typeof window !== "undefined") {
    throw new Error("analyzeBusinessCategory must only be called on the server.");
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return analyzeWithKeywords(input);
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.2,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              'Classify the business into one of: "restaurant", "healthcare", or "agency". Return JSON with keys: category, confidence (0..1), reasoning, suggestedKeywords (string[]).',
          },
          {
            role: "user",
            content: `Business Name: ${input.businessName}\nDescription: ${input.description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      return analyzeWithKeywords(input);
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const content = data.choices?.[0]?.message?.content;
    if (!content) {
      return analyzeWithKeywords(input);
    }

    const parsed = JSON.parse(content);
    return categoryAnalysisResultSchema.parse(parsed);
  } catch {
    return analyzeWithKeywords(input);
  }
}
