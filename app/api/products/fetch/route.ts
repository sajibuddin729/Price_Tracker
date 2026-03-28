import { NextRequest, NextResponse } from "next/server"
import { fetchProductFromUrl, searchProducts, detectProductSource } from "@/lib/api-integrations"

export async function POST(req: NextRequest) {
  try {
    const { url, query, sources } = await req.json()
    
    // If URL is provided, fetch specific product
    if (url) {
      const source = detectProductSource(url)
      if (!source) {
        return NextResponse.json(
          { error: "Unsupported store. Supported: Amazon, eBay, AliExpress, Daraz, Open Food Facts" },
          { status: 400 }
        )
      }
      
      const product = await fetchProductFromUrl(url)
      if (!product) {
        return NextResponse.json(
          { error: "Could not fetch product. Please check the URL." },
          { status: 404 }
        )
      }
      
      return NextResponse.json({ product, source })
    }
    
    // If query is provided, search across sources
    if (query) {
      const results = await searchProducts(query, sources || ["all"])
      return NextResponse.json({ products: results, count: results.length })
    }
    
    return NextResponse.json(
      { error: "Please provide a URL or search query" },
      { status: 400 }
    )
  } catch (error) {
    console.error("Product fetch error:", error)
    return NextResponse.json(
      { error: "Failed to fetch product data" },
      { status: 500 }
    )
  }
}
