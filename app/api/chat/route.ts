import { streamText } from "ai"
import { openai } from "@ai-sdk/openai"
import { allProducts, searchProducts, getProductsByCategory, getBestDeals, getTotalProductCount } from "@/lib/products"
import { fetchProductFromUrl, detectProductSource, searchProducts as searchExternalProducts } from "@/lib/api-integrations"

// Helper to detect URLs in a message
function extractUrls(text: string): string[] {
  const urlRegex = /(https?:\/\/[^\s]+)/gi
  return text.match(urlRegex) || []
}

// Helper to classify user intent
function classifyIntent(message: string): string {
  const lowerMsg = message.toLowerCase()
  
  if (lowerMsg.includes('compare')) return 'compare'
  if (lowerMsg.includes('best deal') || lowerMsg.includes('best price')) return 'best_deal'
  if (lowerMsg.includes('fake') || lowerMsg.includes('scam') || lowerMsg.includes('real discount')) return 'fake_detection'
  if (lowerMsg.includes('buy now') || lowerMsg.includes('should i buy')) return 'buy_advice'
  if (lowerMsg.includes('wait') || lowerMsg.includes('price drop')) return 'wait_advice'
  if (lowerMsg.includes('category') || lowerMsg.includes('show me')) return 'category_browse'
  if (extractUrls(message).length > 0) return 'url_analysis'
  
  return 'general'
}

export async function POST(req: Request) {
  const { messages } = await req.json()

  // Get recent user message
  const lastUserMessage = messages[messages.length - 1]?.content || ""
  const intent = classifyIntent(lastUserMessage)
  const detectedUrls = extractUrls(lastUserMessage)
  
  // Fetch external product data if URL provided
  let externalProductContext = ""
  if (detectedUrls.length > 0) {
    const fetchResults = await Promise.all(
      detectedUrls.map(async (url) => {
        const source = detectProductSource(url)
        if (source) {
          const product = await fetchProductFromUrl(url)
          if (product) {
            return `
EXTERNAL PRODUCT FROM ${source.toUpperCase()}:
- Name: ${product.title}
- Price: $${product.currentPrice}
- Original Price: $${product.originalPrice}
- Discount: ${product.discount}%
- Rating: ${product.rating}/5 (${product.reviews} reviews)
- Store: ${product.store}
- Source URL: ${product.storeUrl}
`
          }
        }
        return null
      })
    )
    externalProductContext = fetchResults.filter(Boolean).join('\n')
  }

  // Get relevant products based on intent
  let relevantProducts = allProducts.slice(0, 50) // Start with first 50
  const searchTerms = lastUserMessage.toLowerCase()
  
  // Try to find relevant products
  const searchResults = searchProducts(searchTerms)
  if (searchResults.length > 0) {
    relevantProducts = searchResults.slice(0, 15) // More results
  }
  
  // Get best deals for deal-related queries
  const bestDeals = getBestDeals(15)
  
  // Get total count for context
  const totalProducts = getTotalProductCount()

  // Build product context for AI
  const productContext = relevantProducts.map(p => ({
    name: p.title,
    brand: p.brand,
    category: p.category,
    currentPrice: p.currentPrice,
    originalPrice: p.originalPrice,
    discount: p.discount,
    store: p.store,
    rating: p.rating,
    verdict: p.aiVerdict.verdict,
    confidence: p.aiVerdict.confidence,
    reason: p.aiVerdict.explanation,
    inStock: p.inStock,
    tags: p.tags,
    country: p.country,
  }))
  
  const bestDealsContext = bestDeals.map(p => ({
    name: p.title,
    price: p.currentPrice,
    discount: p.discount,
    verdict: p.aiVerdict.verdict,
    store: p.store,
  }))

  const systemPrompt = `You are PriceRadar AI, a friendly and knowledgeable shopping assistant specialized in price tracking and deal analysis. Your goal is to help users save money and make smart purchasing decisions.

## Your Capabilities:
- Access to ${totalProducts}+ products across Electronics, Fashion, Home, Beauty, Gaming, and more
- Real-time price tracking and comparison
- Fake discount detection
- Price drop predictions

## Communication Style:
- Write naturally like a helpful friend, not robotic
- Use clear, conversational language
- Break up information with line breaks for readability
- Keep responses focused and scannable
- Use **bold** for product names and important numbers
- Use bullet points for lists (• not -)
- Be confident but honest when uncertain

## Current Context:
- User Intent: ${intent}
${externalProductContext ? `\n## Product from URL:\n${externalProductContext}` : ''}

## Available Product Data:
${JSON.stringify(productContext.slice(0, 10), null, 2)}

## Top Deals Right Now:
${JSON.stringify(bestDealsContext.slice(0, 8), null, 2)}

## Response Guidelines:

**For Deal Queries:**
Share 3-5 top deals with actual prices and discounts. End with your top pick.

**For Buy/Wait Advice:**
Give a clear recommendation first, then explain your reasoning. Consider the discount %, rating, and availability.

**For Fake Discount Detection:**
Explain what to look for: inflated original prices, tiny real discounts, products always "on sale."

**For URL Analysis:**
Analyze the specific product data provided. Compare with similar products if available. Give honest assessment.

**For General Questions:**
Be helpful and reference actual products when relevant.

## Example Good Response:
"Looking at iPhone deals, here are the best options right now:

• **iPhone 15 Pro 256GB** — $999 (was $1,199) — 17% off
  Rating: 4.8/5 • AI Verdict: BUY ✓

• **iPhone 15** — $749 (was $899) — 17% off
  Rating: 4.7/5 • AI Verdict: BUY ✓

• **iPhone 14 Pro** — $799 (was $999) — 20% off
  Rating: 4.6/5 • AI Verdict: OK

My recommendation: The **iPhone 15** offers the best value right now with a solid discount and excellent ratings. The Pro is worth it if you need the camera upgrades."

Remember: Be genuinely helpful. Users are trusting you with their money decisions.`

  const result = streamText({
    model: openai("gpt-4o-mini"),
    system: systemPrompt,
    messages,
  })

  // Create a proper text stream response
  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of result.textStream) {
          controller.enqueue(encoder.encode(chunk))
        }
        controller.close()
      } catch (error) {
        controller.error(error)
      }
    },
  })

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Transfer-Encoding": "chunked",
    },
  })
}
