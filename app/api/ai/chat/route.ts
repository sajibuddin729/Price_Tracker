import { streamText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(req: Request) {
  const { productTitle, currentPrice, originalPrice, category, priceHistory, userMessage } = await req.json()

  const pricePoints = (priceHistory || []).slice(-30)
  const avg30d = pricePoints.length > 0
    ? pricePoints.reduce((sum: number, p: { price: number }) => sum + p.price, 0) / pricePoints.length
    : currentPrice

  const result = streamText({
    model: openai("gpt-4o-mini"),
    system: `You are PriceRadar AI assistant. You provide helpful, concise price analysis and shopping advice. Keep responses short (2-3 sentences max). Use specific numbers from the data provided.`,
    messages: [
      {
        role: "user",
        content: `Analyze this product for me:
Product: ${productTitle}
Category: ${category}
Current Price: $${currentPrice}
Original Price: $${originalPrice}
30-day Average: $${avg30d.toFixed(2)}
Is the current price good? Should I buy now or wait?`,
      },
    ],
  })

  return result.toTextStreamResponse()
}
