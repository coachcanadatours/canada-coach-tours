import { generateText, Output } from "ai";
import { metric } from "@vercel/functions";
import { z } from "zod";
import {
  ParsedTripSchema,
  calculateVehicleRecommendation,
  parsePromptLocally,
  type ParsedTrip,
} from "@/lib/vehicleRecommender";

const RequestSchema = z.object({
  prompt: z.string().trim().min(3, "Please describe your group and gear.").max(600),
});

const GEMINI_MODEL = process.env.AI_GATEWAY_MODEL || "google/gemini-2.5-flash";

const SYSTEM_PROMPT = `You are a Canadian charter bus fleet logistics planner for Coach Canada Tours (a subsidiary of Canada Tours Coach LTD).
Extract structured passenger counts, luggage/equipment quantities, and Canadian route details from the user's plain-English trip description.

Rules:
- Always sum ALL travellers into totalPassengers (e.g., "22 hockey players and 4 coaches" => totalPassengers = 26; if 2 goalies are mentioned separately, include them too).
- For hockey teams mentioning "full gear" or "gear bags", set hockeyBags equal to the number of skaters/players and set goalieKits to the number of goalies (default 2 goalie kits if a full team of 15+ players is described without specifying goalies).
- For ski/snowboard trips, set skiOrSnowboardBags realistically for the group and include largeSuitcases if airport/overnight travel is mentioned.
- For airport transfers (YYZ, YUL, YVR, YYC, YOW), default to 1 largeSuitcase per passenger unless the user explicitly says "carry-ons only".
- Set wheelchairUsers accurately whenever wheelchairs, scooters, or accessibility are mentioned.
- Set wantsBilingualDriver = true when Montreal, Quebec, Quebec City, Mont-Tremblant, Ottawa–Gatineau, French, or bilingual is mentioned.
- Write aiSummary in warm, concise Canadian English (spelling: travellers, centre, kilometres). NEVER mention prices, rates, or dollar amounts.`;

export async function POST(req: Request) {
  const startedAt = performance.now();

  try {
    const body = await req.json().catch(() => null);
    const parsedInput = RequestSchema.safeParse(body);

    if (!parsedInput.success) {
      metric("vehicle_recommender.requests", 1, {
        outcome: "invalid_input",
        engine: "none",
      });
      return Response.json(
        { error: parsedInput.error.issues[0]?.message || "Invalid request." },
        { status: 400 }
      );
    }

    const { prompt } = parsedInput.data;
    let parsedTrip: ParsedTrip;
    let engine: "gemini" | "fallback" = "gemini";

    try {
      const { output } = await generateText({
        model: GEMINI_MODEL,
        output: Output.object({ schema: ParsedTripSchema }),
        system: SYSTEM_PROMPT,
        prompt,
        maxRetries: 1,
        abortSignal: AbortSignal.timeout(12000),
      });

      if (!output) {
        throw new Error("Empty structured output from Gemini");
      }
      parsedTrip = output;
    } catch {
      // Seamless deterministic fallback so visitors always get an instant Canadian capacity answer
      engine = "fallback";
      parsedTrip = parsePromptLocally(prompt);
    }

    const recommendation = calculateVehicleRecommendation(parsedTrip);

    metric("vehicle_recommender.requests", 1, {
      outcome: "success",
      engine,
      recommended_tier: recommendation.recommendedVehicle.slug,
    });
    metric("vehicle_recommender.duration_ms", performance.now() - startedAt, {
      engine,
    });

    return Response.json({
      engine,
      model: engine === "gemini" ? GEMINI_MODEL : "deterministic-fallback",
      recommendation,
    });
  } catch {
    metric("vehicle_recommender.requests", 1, {
      outcome: "error",
      engine: "none",
    });
    metric("vehicle_recommender.duration_ms", performance.now() - startedAt, {
      engine: "none",
    });
    return Response.json(
      { error: "Unable to analyze your trip right now. Please try again or call (416) 444-3000." },
      { status: 500 }
    );
  }
}
