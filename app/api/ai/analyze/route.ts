import { generateText, Output } from "ai"
import { openai } from "@ai-sdk/openai"
import { z } from "zod"

export async function POST(req: Request) {
  const { productTitle, currentPrice, originalPrice, priceHistory, store } = await req.json()

  const pricePoints = (priceHistory || []).slice(-30)
  const avg30d = pricePoints.length > 0
    ? pricePoints.reduce((sum: number, p: { price: number }) => sum + p.price, 0) / pricePoints.length
    : currentPrice
  const lowest = pricePoints.length > 0
    ? Math.min(...pricePoints.map((p: { price: number }) => p.price))
    : currentPrice
  const highest = pricePoints.length > 0
    ? Math.max(...pricePoints.map((p: { price: number }) => p.price))
    : currentPrice

  const result = await generateText({
    model: openai("gpt-4o-mini"),
    output: Output.object({
      schema: z.object({
        verdict: z.enum(["BUY", "WAIT", "OK"]),
        confidence: z.number(),
        explanation: z.string(),
        reasons: z.array(z.string()),
        isFakeDiscount: z.boolean(),
        fakeDiscountReason: z.string().nullable(),
        dropProbability: z.number(),
        predictedPrice7d: z.number().nullable(),
      }),
    }),
    prompt: `You are PriceRadar AI, a price analysis expert. Analyze this product deal and provide your verdict.

Product: ${productTitle}
Store: ${store}
Current Price: $${currentPrice}
Original/Listed Price: $${originalPrice}
Discount Claimed: ${originalPrice > currentPrice ? Math.round((1 - currentPrice / originalPrice) * 100) : 0}%

Price History (last 30 days):
- 30-day average: $${avg30d.toFixed(2)}
- Lowest in period: $${lowest}
- Highest in period: $${highest}
- Current vs avg: ${currentPrice < avg30d ? "BELOW" : "ABOVE"} average by $${Math.abs(currentPrice - avg30d).toFixed(2)}

Rules for verdict:
- BUY: If current price is significantly below 30-day average OR near all-time low OR genuine large discount
- WAIT: If price is trending down, sale season approaching, or new model coming
- OK: If price is around average, nothing special

Rules for fake discount:
- If the "original price" was only briefly shown or inflated before discount, mark as fake
- If the 30d average is close to current "discounted" price, the discount is likely fake
- Check if discount % matches actual price history

Provide confidence 0-1, clear explanation, 3 reasons, fake discount analysis, and 7-day drop probability (0-1).
For predictedPrice7d, estimate where the price will be in 7 days based on trends.`,
  })

  return Response.json(result.output)
}
