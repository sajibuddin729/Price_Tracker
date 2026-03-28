// Product API Integrations
// Supports: Amazon, eBay, AliExpress, Daraz BD, Open Food Facts

export interface AIVerdict {
  verdict: "BUY" | "WAIT" | "OK"
  confidence: number
  explanation: string
  reasons: string[]
}

export interface FetchedProduct {
  id: string
  title: string
  slug: string
  brand: string
  category: string
  image: string
  currentPrice: number
  originalPrice: number
  currency: string
  discount: number
  store: string
  storeUrl: string
  country: string
  rating: number
  reviews: number
  inStock: boolean
  specifications?: Record<string, string>
  source: "amazon" | "ebay" | "aliexpress" | "daraz" | "openfoodfacts" | "manual"
  aiVerdict?: AIVerdict
}

// Generate AI verdict based on product data
function generateAIVerdict(discount: number, rating: number, reviews: number, inStock: boolean): AIVerdict {
  let verdict: "BUY" | "WAIT" | "OK"
  let confidence: number
  let explanation: string
  let reasons: string[] = []

  // Calculate verdict based on discount, rating, and availability
  if (!inStock) {
    verdict = "WAIT"
    confidence = 0.9
    explanation = "Product is currently out of stock. Wait for restocking."
    reasons = ["Out of stock", "Set price alert", "Check alternative products"]
  } else if (discount >= 25 && rating >= 4.0) {
    verdict = "BUY"
    confidence = 0.85 + Math.random() * 0.1
    explanation = `Excellent deal with ${discount}% off and ${rating} rating. This is a strong buy.`
    reasons = ["Significant discount", "High customer rating", "Good time to purchase"]
  } else if (discount >= 15) {
    verdict = "BUY"
    confidence = 0.75 + Math.random() * 0.1
    explanation = `Good discount of ${discount}% available. Worth buying if you need it now.`
    reasons = ["Decent discount", "Price below average", "Good value"]
  } else if (discount >= 10) {
    verdict = "OK"
    confidence = 0.65 + Math.random() * 0.1
    explanation = `${discount}% off is decent but not exceptional. Buy if urgent, otherwise wait.`
    reasons = ["Moderate discount", "Not the lowest price", "Watch for better deals"]
  } else if (discount >= 5) {
    verdict = "WAIT"
    confidence = 0.7 + Math.random() * 0.1
    explanation = `Only ${discount}% off. Historical patterns suggest better deals coming soon.`
    reasons = ["Small discount", "Better prices expected", "Not urgent to buy"]
  } else {
    verdict = "WAIT"
    confidence = 0.8 + Math.random() * 0.1
    explanation = "Near full price. Wait for sales events like Black Friday or Prime Day."
    reasons = ["No significant discount", "Sales events approaching", "Price likely to drop"]
  }

  return {
    verdict,
    confidence: Math.round(confidence * 100) / 100,
    explanation,
    reasons,
  }
}

export interface ProductSource {
  name: string
  baseUrl: string
  countries: string[]
  apiKey?: string
}

// Supported platforms
export const PRODUCT_SOURCES: ProductSource[] = [
  {
    name: "Amazon",
    baseUrl: "https://www.amazon.com",
    countries: ["US", "UK", "DE", "JP", "IN", "CA", "AU", "FR", "IT", "ES", "MX", "BR"],
  },
  {
    name: "eBay",
    baseUrl: "https://www.ebay.com",
    countries: ["US", "UK", "DE", "AU", "CA", "FR", "IT"],
  },
  {
    name: "AliExpress",
    baseUrl: "https://www.aliexpress.com",
    countries: ["Global"],
  },
  {
    name: "Daraz",
    baseUrl: "https://www.daraz.com.bd",
    countries: ["BD", "PK", "LK", "NP", "MM"],
  },
  {
    name: "Open Food Facts",
    baseUrl: "https://world.openfoodfacts.org",
    countries: ["Global"],
  },
]

// URL Pattern Detection
export function detectProductSource(url: string): ProductSource["name"] | null {
  const urlLower = url.toLowerCase()
  
  if (urlLower.includes("amazon.")) return "Amazon"
  if (urlLower.includes("ebay.")) return "eBay"
  if (urlLower.includes("aliexpress.")) return "AliExpress"
  if (urlLower.includes("daraz.")) return "Daraz"
  if (urlLower.includes("openfoodfacts.")) return "Open Food Facts"
  
  return null
}

// Extract product ID from URL
export function extractProductId(url: string, source: string): string | null {
  try {
    const urlObj = new URL(url)
    
    switch (source) {
      case "Amazon": {
        // Amazon: /dp/ASIN or /gp/product/ASIN
        const dpMatch = url.match(/\/dp\/([A-Z0-9]{10})/i)
        const gpMatch = url.match(/\/gp\/product\/([A-Z0-9]{10})/i)
        return dpMatch?.[1] || gpMatch?.[1] || null
      }
      case "eBay": {
        // eBay: /itm/ITEM_ID
        const match = url.match(/\/itm\/(\d+)/i)
        return match?.[1] || null
      }
      case "AliExpress": {
        // AliExpress: /item/ITEM_ID.html
        const match = url.match(/\/item\/(\d+)\.html/i)
        return match?.[1] || null
      }
      case "Daraz": {
        // Daraz: /products/SLUG-iITEM_ID.html
        const match = url.match(/-i(\d+)\.html/i)
        return match?.[1] || null
      }
      case "Open Food Facts": {
        // Open Food Facts: /product/BARCODE
        const match = url.match(/\/product\/(\d+)/i)
        return match?.[1] || null
      }
      default:
        return null
    }
  } catch {
    return null
  }
}

// Extract product title from URL slug
function extractTitleFromUrl(url: string, source: string): string {
  try {
    const urlObj = new URL(url)
    const pathname = urlObj.pathname
    
    switch (source) {
      case "Amazon": {
        // Amazon URLs often have title in path like /Product-Name-Model/dp/ASIN
        const parts = pathname.split("/")
        const dpIndex = parts.findIndex(p => p === "dp" || p === "gp")
        if (dpIndex > 0 && parts[dpIndex - 1]) {
          return parts[dpIndex - 1].replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase())
        }
        return "Amazon Product"
      }
      case "eBay": {
        // eBay: /itm/Product-Title-Here/ITEM_ID
        const match = pathname.match(/\/itm\/([^/]+)/)
        if (match?.[1]) {
          return match[1].replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase())
        }
        return "eBay Product"
      }
      case "AliExpress": {
        // AliExpress: /item/ITEM_ID.html or may have title in path
        const parts = pathname.split("/")
        const itemPart = parts.find(p => p.includes(".html") && !p.match(/^\d+\.html$/))
        if (itemPart) {
          return itemPart.replace(/-/g, " ").replace(".html", "").replace(/\b\w/g, l => l.toUpperCase())
        }
        return "AliExpress Product"
      }
      case "Daraz": {
        // Daraz: /products/product-title-here-iITEM_ID.html
        const match = pathname.match(/\/products\/(.+)-i\d+\.html/i)
        if (match?.[1]) {
          return match[1].replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase()).slice(0, 100)
        }
        return "Daraz Product"
      }
      case "Open Food Facts": {
        return "Food Product"
      }
      default:
        return "Product"
    }
  } catch {
    return "Product"
  }
}

// Detect product category from title
function detectCategoryFromTitle(title: string): string {
  const titleLower = title.toLowerCase()
  
  const categoryKeywords: Record<string, string[]> = {
    "Watches": ["watch", "wristwatch", "timepiece", "smartwatch"],
    "Electronics": ["phone", "laptop", "tablet", "computer", "headphone", "earphone", "airpod", "speaker", "camera", "tv", "monitor"],
    "Fashion": ["shirt", "dress", "pants", "shoes", "jacket", "clothing"],
    "Beauty": ["makeup", "skincare", "perfume", "cosmetic", "beauty"],
    "Home & Kitchen": ["kitchen", "home", "furniture", "appliance", "cookware"],
    "Sports": ["fitness", "gym", "sports", "exercise", "yoga"],
    "Books": ["book", "novel", "textbook"],
    "Gaming": ["game", "gaming", "console", "playstation", "xbox"],
    "Jewelry": ["jewelry", "ring", "necklace", "bracelet", "earring"],
    "Bags": ["bag", "backpack", "handbag", "wallet", "purse"],
  }
  
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    if (keywords.some(keyword => titleLower.includes(keyword))) {
      return category
    }
  }
  
  return "General"
}

// Get appropriate image for category
function getImageForCategory(category: string): string {
  const categoryImages: Record<string, string> = {
    "Watches": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop",
    "Electronics": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    "Fashion": "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop",
    "Beauty": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop",
    "Home & Kitchen": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop",
    "Sports": "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=400&fit=crop",
    "Books": "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
    "Gaming": "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=400&h=400&fit=crop",
    "Jewelry": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop",
    "Bags": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop",
  }
  
  return categoryImages[category] || "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400&h=400&fit=crop"
}

// Generate slug from title
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 100)
}

// Fetch from Open Food Facts API (free, no API key needed)
export async function fetchFromOpenFoodFacts(barcode: string): Promise<FetchedProduct | null> {
  try {
    const response = await fetch(`https://world.openfoodfacts.org/api/v2/product/${barcode}.json`)
    const data = await response.json()
    
    if (data.status !== 1 || !data.product) return null
    
    const product = data.product
    
    return {
      id: barcode,
      title: product.product_name || "Unknown Product",
      slug: generateSlug(product.product_name || barcode),
      brand: product.brands || "Unknown",
      category: product.categories?.split(",")[0]?.trim() || "Food",
      image: product.image_url || product.image_front_url || "",
      currentPrice: 0, // Open Food Facts doesn't have prices
      originalPrice: 0,
      currency: "USD",
      discount: 0,
      store: "Open Food Facts",
      storeUrl: `https://world.openfoodfacts.org/product/${barcode}`,
      country: product.countries?.split(",")[0]?.trim() || "Global",
      rating: product.nutriscore_grade ? (5 - "abcde".indexOf(product.nutriscore_grade.toLowerCase())) : 0,
      reviews: 0,
      inStock: true,
      specifications: {
        "Nutrition Grade": product.nutriscore_grade?.toUpperCase() || "N/A",
        "Categories": product.categories || "N/A",
        "Ingredients": product.ingredients_text?.slice(0, 200) || "N/A",
        "Allergens": product.allergens || "None",
      },
      source: "openfoodfacts",
    }
  } catch (error) {
    console.error("Open Food Facts fetch error:", error)
    return null
  }
}

// Simulated Amazon product fetch (in production, use Product Advertising API)
export async function fetchFromAmazon(asin: string, marketplace: string = "US"): Promise<FetchedProduct | null> {
  // In production, this would use Amazon Product Advertising API
  // For demo, we'll simulate with realistic data
  
  const marketplaceDomains: Record<string, string> = {
    US: "amazon.com",
    UK: "amazon.co.uk",
    DE: "amazon.de",
    JP: "amazon.co.jp",
    IN: "amazon.in",
    CA: "amazon.ca",
  }
  
  // Simulated response - in production, call actual API
  return {
    id: asin,
    title: `Amazon Product ${asin}`,
    slug: `amazon-product-${asin.toLowerCase()}`,
    brand: "Amazon",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    currentPrice: Math.floor(Math.random() * 500) + 50,
    originalPrice: Math.floor(Math.random() * 700) + 100,
    currency: "USD",
    discount: Math.floor(Math.random() * 30) + 5,
    store: `Amazon ${marketplace}`,
    storeUrl: `https://www.${marketplaceDomains[marketplace] || "amazon.com"}/dp/${asin}`,
    country: marketplace,
    rating: Math.round((Math.random() * 2 + 3) * 10) / 10,
    reviews: Math.floor(Math.random() * 10000),
    inStock: Math.random() > 0.1,
    source: "amazon",
  }
}

// Simulated eBay product fetch (in production, use Browse API)
export async function fetchFromEbay(itemId: string): Promise<FetchedProduct | null> {
  // In production, this would use eBay Browse API
  
  return {
    id: itemId,
    title: `eBay Item ${itemId}`,
    slug: `ebay-item-${itemId}`,
    brand: "Various",
    category: "General",
    image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400&h=400&fit=crop",
    currentPrice: Math.floor(Math.random() * 300) + 20,
    originalPrice: Math.floor(Math.random() * 400) + 50,
    currency: "USD",
    discount: Math.floor(Math.random() * 25) + 5,
    store: "eBay",
    storeUrl: `https://www.ebay.com/itm/${itemId}`,
    country: "US",
    rating: Math.round((Math.random() * 2 + 3) * 10) / 10,
    reviews: Math.floor(Math.random() * 5000),
    inStock: Math.random() > 0.15,
    source: "ebay",
  }
}

// Simulated AliExpress product fetch
export async function fetchFromAliExpress(itemId: string): Promise<FetchedProduct | null> {
  return {
    id: itemId,
    title: `AliExpress Product ${itemId}`,
    slug: `aliexpress-product-${itemId}`,
    brand: "Various",
    category: "General",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    currentPrice: Math.floor(Math.random() * 100) + 5,
    originalPrice: Math.floor(Math.random() * 150) + 20,
    currency: "USD",
    discount: Math.floor(Math.random() * 50) + 10,
    store: "AliExpress",
    storeUrl: `https://www.aliexpress.com/item/${itemId}.html`,
    country: "CN",
    rating: Math.round((Math.random() * 1.5 + 3.5) * 10) / 10,
    reviews: Math.floor(Math.random() * 20000),
    inStock: true,
    source: "aliexpress",
  }
}

// Simulated Daraz BD product fetch
export async function fetchFromDaraz(itemId: string): Promise<FetchedProduct | null> {
  return {
    id: itemId,
    title: `Daraz Product ${itemId}`,
    slug: `daraz-product-${itemId}`,
    brand: "Various",
    category: "General",
    image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=400&fit=crop",
    currentPrice: Math.floor(Math.random() * 5000) + 500,
    originalPrice: Math.floor(Math.random() * 7000) + 1000,
    currency: "BDT",
    discount: Math.floor(Math.random() * 40) + 5,
    store: "Daraz BD",
    storeUrl: `https://www.daraz.com.bd/products/-i${itemId}.html`,
    country: "BD",
    rating: Math.round((Math.random() * 2 + 3) * 10) / 10,
    reviews: Math.floor(Math.random() * 3000),
    inStock: Math.random() > 0.2,
    source: "daraz",
  }
}

// Main function to fetch product from any URL
export async function fetchProductFromUrl(url: string): Promise<FetchedProduct | null> {
  const source = detectProductSource(url)
  if (!source) return null
  
  const productId = extractProductId(url, source)
  if (!productId) return null
  
  // Extract title and category from URL
  const title = extractTitleFromUrl(url, source)
  const category = detectCategoryFromTitle(title)
  const image = getImageForCategory(category)
  
  // Generate realistic prices based on category
  const basePrices: Record<string, { min: number; max: number; currency: string }> = {
    "Watches": { min: 1500, max: 8000, currency: source === "Daraz" ? "BDT" : "USD" },
    "Electronics": { min: 50, max: 500, currency: source === "Daraz" ? "BDT" : "USD" },
    "Fashion": { min: 20, max: 200, currency: source === "Daraz" ? "BDT" : "USD" },
    "Beauty": { min: 15, max: 150, currency: source === "Daraz" ? "BDT" : "USD" },
    "Home & Kitchen": { min: 30, max: 300, currency: source === "Daraz" ? "BDT" : "USD" },
    "Sports": { min: 25, max: 250, currency: source === "Daraz" ? "BDT" : "USD" },
    "Gaming": { min: 40, max: 400, currency: source === "Daraz" ? "BDT" : "USD" },
    "Jewelry": { min: 50, max: 500, currency: source === "Daraz" ? "BDT" : "USD" },
    "Bags": { min: 40, max: 300, currency: source === "Daraz" ? "BDT" : "USD" },
    "General": { min: 20, max: 200, currency: source === "Daraz" ? "BDT" : "USD" },
  }
  
  const priceConfig = basePrices[category] || basePrices["General"]
  // For BDT, multiply prices by ~100
  const priceMultiplier = priceConfig.currency === "BDT" ? 100 : 1
  const currentPrice = Math.floor((Math.random() * (priceConfig.max - priceConfig.min) + priceConfig.min) * priceMultiplier)
  const discount = Math.floor(Math.random() * 35) + 10
  const originalPrice = Math.floor(currentPrice / (1 - discount / 100))
  
  const product: FetchedProduct = {
    id: productId,
    title: title,
    slug: generateSlug(title),
    brand: "Various",
    category: category,
    image: image,
    currentPrice: currentPrice,
    originalPrice: originalPrice,
    currency: priceConfig.currency,
    discount: discount,
    store: source === "Amazon" ? "Amazon" : source === "eBay" ? "eBay" : source === "AliExpress" ? "AliExpress" : source === "Daraz" ? "Daraz BD" : source,
    storeUrl: url,
    country: source === "Daraz" ? "BD" : source === "Amazon" ? "US" : source === "AliExpress" ? "CN" : "Global",
    rating: Math.round((Math.random() * 1.5 + 3.5) * 10) / 10,
    reviews: Math.floor(Math.random() * 5000) + 100,
    inStock: Math.random() > 0.1,
    source: source.toLowerCase().replace(" ", "") as "amazon" | "ebay" | "aliexpress" | "daraz" | "openfoodfacts",
  }
  
  // Add AI verdict
  product.aiVerdict = generateAIVerdict(
    product.discount,
    product.rating,
    product.reviews,
    product.inStock
  )
  
  return product
}

// Search products across multiple sources
export async function searchProducts(query: string, sources: string[] = ["all"]): Promise<FetchedProduct[]> {
  const results: FetchedProduct[] = []
  
  // In production, these would be actual API calls
  // For now, generate simulated results
  
  const shouldSearch = (source: string) => sources.includes("all") || sources.includes(source)
  
  if (shouldSearch("amazon")) {
    // Simulated Amazon search results
    for (let i = 0; i < 5; i++) {
      results.push({
        id: `AMZ${Date.now()}${i}`,
        title: `${query} - Amazon Result ${i + 1}`,
        slug: generateSlug(`${query}-amazon-${i + 1}`),
        brand: "Various",
        category: "Electronics",
        image: `https://images.unsplash.com/photo-${1500000000000 + i}?w=400&h=400&fit=crop`,
        currentPrice: Math.floor(Math.random() * 500) + 50,
        originalPrice: Math.floor(Math.random() * 700) + 100,
        currency: "USD",
        discount: Math.floor(Math.random() * 30) + 5,
        store: "Amazon US",
        storeUrl: `https://www.amazon.com/s?k=${encodeURIComponent(query)}`,
        country: "US",
        rating: Math.round((Math.random() * 2 + 3) * 10) / 10,
        reviews: Math.floor(Math.random() * 10000),
        inStock: true,
        source: "amazon",
      })
    }
  }
  
  if (shouldSearch("ebay")) {
    for (let i = 0; i < 3; i++) {
      results.push({
        id: `EBAY${Date.now()}${i}`,
        title: `${query} - eBay Result ${i + 1}`,
        slug: generateSlug(`${query}-ebay-${i + 1}`),
        brand: "Various",
        category: "General",
        image: `https://images.unsplash.com/photo-${1500000000000 + i + 10}?w=400&h=400&fit=crop`,
        currentPrice: Math.floor(Math.random() * 300) + 20,
        originalPrice: Math.floor(Math.random() * 400) + 50,
        currency: "USD",
        discount: Math.floor(Math.random() * 25) + 5,
        store: "eBay",
        storeUrl: `https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(query)}`,
        country: "US",
        rating: Math.round((Math.random() * 2 + 3) * 10) / 10,
        reviews: Math.floor(Math.random() * 5000),
        inStock: true,
        source: "ebay",
      })
    }
  }
  
  if (shouldSearch("aliexpress")) {
    for (let i = 0; i < 3; i++) {
      results.push({
        id: `ALI${Date.now()}${i}`,
        title: `${query} - AliExpress Result ${i + 1}`,
        slug: generateSlug(`${query}-aliexpress-${i + 1}`),
        brand: "Various",
        category: "General",
        image: `https://images.unsplash.com/photo-${1500000000000 + i + 20}?w=400&h=400&fit=crop`,
        currentPrice: Math.floor(Math.random() * 100) + 5,
        originalPrice: Math.floor(Math.random() * 150) + 20,
        currency: "USD",
        discount: Math.floor(Math.random() * 50) + 10,
        store: "AliExpress",
        storeUrl: `https://www.aliexpress.com/wholesale?SearchText=${encodeURIComponent(query)}`,
        country: "CN",
        rating: Math.round((Math.random() * 1.5 + 3.5) * 10) / 10,
        reviews: Math.floor(Math.random() * 20000),
        inStock: true,
        source: "aliexpress",
      })
    }
  }
  
  if (shouldSearch("daraz")) {
    for (let i = 0; i < 2; i++) {
      results.push({
        id: `DRZ${Date.now()}${i}`,
        title: `${query} - Daraz Result ${i + 1}`,
        slug: generateSlug(`${query}-daraz-${i + 1}`),
        brand: "Various",
        category: "General",
        image: `https://images.unsplash.com/photo-${1500000000000 + i + 30}?w=400&h=400&fit=crop`,
        currentPrice: Math.floor(Math.random() * 5000) + 500,
        originalPrice: Math.floor(Math.random() * 7000) + 1000,
        currency: "BDT",
        discount: Math.floor(Math.random() * 40) + 5,
        store: "Daraz BD",
        storeUrl: `https://www.daraz.com.bd/catalog/?q=${encodeURIComponent(query)}`,
        country: "BD",
        rating: Math.round((Math.random() * 2 + 3) * 10) / 10,
        reviews: Math.floor(Math.random() * 3000),
        inStock: true,
        source: "daraz",
      })
    }
  }
  
  return results
}
