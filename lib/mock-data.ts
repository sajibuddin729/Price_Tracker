export interface Product {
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
  storeFlag: string
  rating: number
  reviews: number
  priceHistory: PricePoint[]
  aiVerdict: AIVerdict
  isFakeDiscount: boolean
  fakeDiscountReason?: string
  dropProbability: number
  lastChecked: string
  sources: ProductSource[]
}

export interface PricePoint {
  date: string
  price: number
}

export interface AIVerdict {
  verdict: "BUY" | "WAIT" | "OK"
  confidence: number
  explanation: string
  reasons: string[]
}

export interface ProductSource {
  store: string
  storeFlag: string
  price: number
  currency: string
  url: string
}

export interface Deal {
  id: string
  product: Product
  dropAmount: number
  dropPercent: number
  isLowestEver: boolean
  isTrending: boolean
}

export interface AITrainingLog {
  id: string
  timestamp: string
  model: string
  accuracy: number
  dataPoints: number
  status: "training" | "completed" | "failed"
  improvement: number
  epoch: number
  loss: number
}

// Pre-computed static price history to avoid any hydration mismatch
// Each product has 91 data points (90 days + today)
function staticPriceHistory(basePrice: number, seed: number): PricePoint[] {
  const points: PricePoint[] = []
  let s = seed
  for (let i = 90; i >= 0; i--) {
    s = (s * 16807) % 2147483647
    const r = (s - 1) / 2147483646
    const variance = (r - 0.4) * basePrice * 0.15
    const price = Math.round((basePrice + variance) * 100) / 100
    // Use fixed dates relative to 2026-03-03
    const d = new Date(2026, 2, 3) // March 3, 2026
    d.setDate(d.getDate() - i)
    const month = String(d.getMonth() + 1).padStart(2, "0")
    const day = String(d.getDate()).padStart(2, "0")
    points.push({
      date: `${d.getFullYear()}-${month}-${day}`,
      price,
    })
  }
  return points
}

// Pre-compute all price histories at module level (runs once, same on server & client)
const PH_IPHONE = staticPriceHistory(920, 101)
const PH_AIRPODS = staticPriceHistory(220, 202)
const PH_SONY = staticPriceHistory(300, 303)
const PH_SAMSUNG = staticPriceHistory(380, 404)
const PH_SWITCH = staticPriceHistory(340, 505)
const PH_WATCH = staticPriceHistory(375, 606)
const PH_DJI = staticPriceHistory(750, 707)
const PH_DYSON = staticPriceHistory(650, 808)

export const products: Product[] = [
  {
    id: "1",
    title: "Apple iPhone 15 (128GB)",
    slug: "apple-iphone-15-128gb",
    brand: "Apple",
    category: "Smartphones",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop",
    currentPrice: 899,
    originalPrice: 999,
    currency: "USD",
    discount: 10,
    store: "Amazon US",
    storeFlag: "US",
    rating: 4.7,
    reviews: 12453,
    priceHistory: PH_IPHONE,
    aiVerdict: {
      verdict: "BUY",
      confidence: 0.85,
      explanation: "Price is 8% below 30-day average. Historical data suggests this is a strong deal.",
      reasons: [
        "Price is below 30-day average",
        "Seasonal trend shows prices rising soon",
        "High demand period approaching",
      ],
    },
    isFakeDiscount: false,
    dropProbability: 0.23,
    lastChecked: "2 min ago",
    sources: [
      { store: "Amazon US", storeFlag: "US", price: 899, currency: "USD", url: "#" },
      { store: "Amazon UK", storeFlag: "GB", price: 1100, currency: "USD", url: "#" },
      { store: "Best Buy", storeFlag: "US", price: 949, currency: "USD", url: "#" },
    ],
  },
  {
    id: "2",
    title: "Apple AirPods Pro (2nd Gen)",
    slug: "apple-airpods-pro-2nd-gen",
    brand: "Apple",
    category: "Audio",
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&h=400&fit=crop",
    currentPrice: 189,
    originalPrice: 249,
    currency: "USD",
    discount: 24,
    store: "Amazon US",
    storeFlag: "US",
    rating: 4.8,
    reviews: 34521,
    priceHistory: PH_AIRPODS,
    aiVerdict: {
      verdict: "BUY",
      confidence: 0.92,
      explanation: "Lowest price in 60 days. Strong buy signal.",
      reasons: [
        "Near all-time low price",
        "High discount percentage is genuine",
        "Positive price trend for buyers",
      ],
    },
    isFakeDiscount: false,
    dropProbability: 0.12,
    lastChecked: "5 min ago",
    sources: [
      { store: "Amazon US", storeFlag: "US", price: 189, currency: "USD", url: "#" },
      { store: "Best Buy", storeFlag: "US", price: 199, currency: "USD", url: "#" },
    ],
  },
  {
    id: "3",
    title: "Sony WH-1000XM4",
    slug: "sony-wh-1000xm4",
    brand: "Sony",
    category: "Audio",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop",
    currentPrice: 248,
    originalPrice: 349,
    currency: "USD",
    discount: 29,
    store: "Amazon US",
    storeFlag: "US",
    rating: 4.6,
    reviews: 28934,
    priceHistory: PH_SONY,
    aiVerdict: {
      verdict: "BUY",
      confidence: 0.88,
      explanation: "Great value. Price has been declining steadily.",
      reasons: [
        "Successor model released, prices dropping",
        "Below 90-day average",
        "Excellent value for features",
      ],
    },
    isFakeDiscount: false,
    dropProbability: 0.45,
    lastChecked: "8 min ago",
    sources: [
      { store: "Amazon US", storeFlag: "US", price: 248, currency: "USD", url: "#" },
      { store: "B&H Photo", storeFlag: "US", price: 268, currency: "USD", url: "#" },
    ],
  },
  {
    id: "4",
    title: "Samsung 32\" 4K Monitor",
    slug: "samsung-32-4k-monitor",
    brand: "Samsung",
    category: "Monitors",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop",
    currentPrice: 329,
    originalPrice: 449,
    currency: "USD",
    discount: 27,
    store: "Best Buy",
    storeFlag: "US",
    rating: 4.5,
    reviews: 8721,
    priceHistory: PH_SAMSUNG,
    aiVerdict: {
      verdict: "WAIT",
      confidence: 0.72,
      explanation: "Price might drop further during upcoming sale events.",
      reasons: [
        "Sale season approaching",
        "Competitor models launching soon",
        "Price hasn't reached floor yet",
      ],
    },
    isFakeDiscount: true,
    fakeDiscountReason: "Original price was inflated 2 weeks before discount. The actual average price over 60 days was $359, making the real discount only ~8%.",
    dropProbability: 0.67,
    lastChecked: "12 min ago",
    sources: [
      { store: "Best Buy", storeFlag: "US", price: 329, currency: "USD", url: "#" },
      { store: "Amazon US", storeFlag: "US", price: 349, currency: "USD", url: "#" },
    ],
  },
  {
    id: "5",
    title: "Nintendo Switch OLED",
    slug: "nintendo-switch-oled",
    brand: "Nintendo",
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400&h=400&fit=crop",
    currentPrice: 315,
    originalPrice: 349,
    currency: "USD",
    discount: 10,
    store: "Amazon US",
    storeFlag: "US",
    rating: 4.8,
    reviews: 45231,
    priceHistory: PH_SWITCH,
    aiVerdict: {
      verdict: "OK",
      confidence: 0.65,
      explanation: "Decent price but not the lowest we've seen.",
      reasons: [
        "Small discount from MSRP",
        "Prices rarely drop much more",
        "Stable demand keeps prices firm",
      ],
    },
    isFakeDiscount: false,
    dropProbability: 0.18,
    lastChecked: "3 min ago",
    sources: [
      { store: "Amazon US", storeFlag: "US", price: 315, currency: "USD", url: "#" },
      { store: "Walmart", storeFlag: "US", price: 325, currency: "USD", url: "#" },
    ],
  },
  {
    id: "6",
    title: "Apple Watch Series 9",
    slug: "apple-watch-series-9",
    brand: "Apple",
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=400&h=400&fit=crop",
    currentPrice: 349,
    originalPrice: 399,
    currency: "USD",
    discount: 13,
    store: "Amazon US",
    storeFlag: "US",
    rating: 4.6,
    reviews: 15823,
    priceHistory: PH_WATCH,
    aiVerdict: {
      verdict: "WAIT",
      confidence: 0.78,
      explanation: "New model expected soon. Wait for better prices.",
      reasons: [
        "New model announcement imminent",
        "Current model will see bigger discounts",
        "Historical pattern shows 20%+ drops after new release",
      ],
    },
    isFakeDiscount: false,
    dropProbability: 0.72,
    lastChecked: "6 min ago",
    sources: [
      { store: "Amazon US", storeFlag: "US", price: 349, currency: "USD", url: "#" },
      { store: "Apple Store", storeFlag: "US", price: 399, currency: "USD", url: "#" },
    ],
  },
  {
    id: "7",
    title: "DJI Mini 4 Pro Drone",
    slug: "dji-mini-4-pro-drone",
    brand: "DJI",
    category: "Drones",
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=400&fit=crop",
    currentPrice: 699,
    originalPrice: 799,
    currency: "USD",
    discount: 13,
    store: "Amazon US",
    storeFlag: "US",
    rating: 4.7,
    reviews: 6543,
    priceHistory: PH_DJI,
    aiVerdict: {
      verdict: "BUY",
      confidence: 0.81,
      explanation: "Good price for this model. Rarely goes lower.",
      reasons: [
        "Near lowest observed price",
        "High demand product",
        "Limited discount events for DJI products",
      ],
    },
    isFakeDiscount: false,
    dropProbability: 0.15,
    lastChecked: "10 min ago",
    sources: [
      { store: "Amazon US", storeFlag: "US", price: 699, currency: "USD", url: "#" },
      { store: "B&H Photo", storeFlag: "US", price: 729, currency: "USD", url: "#" },
    ],
  },
  {
    id: "8",
    title: "Dyson V15 Detect Vacuum",
    slug: "dyson-v15-detect-vacuum",
    brand: "Dyson",
    category: "Home",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=400&fit=crop",
    currentPrice: 549,
    originalPrice: 749,
    currency: "USD",
    discount: 27,
    store: "Amazon US",
    storeFlag: "US",
    rating: 4.5,
    reviews: 9876,
    priceHistory: PH_DYSON,
    aiVerdict: {
      verdict: "BUY",
      confidence: 0.91,
      explanation: "Excellent deal. Near all-time lowest price.",
      reasons: [
        "27% off is significant for Dyson",
        "Near historical lowest price",
        "High-demand product rarely discounted this much",
      ],
    },
    isFakeDiscount: false,
    dropProbability: 0.08,
    lastChecked: "1 min ago",
    sources: [
      { store: "Amazon US", storeFlag: "US", price: 549, currency: "USD", url: "#" },
      { store: "Dyson Direct", storeFlag: "US", price: 649, currency: "USD", url: "#" },
    ],
  },
]

export const deals: Deal[] = products.map((product, i) => ({
  id: `deal-${product.id}`,
  product,
  dropAmount: product.originalPrice - product.currentPrice,
  dropPercent: product.discount,
  isLowestEver: i % 3 === 0,
  isTrending: i % 2 === 0,
}))

export const categories = [
  "All",
  "Smartphones",
  "Audio",
  "Monitors",
  "Gaming",
  "Wearables",
  "Drones",
  "Home",
]

export const aiTrainingLogs: AITrainingLog[] = [
  {
    id: "t1",
    timestamp: "2026-03-03T11:55:00Z",
    model: "PricePredictor v3.2",
    accuracy: 94.2,
    dataPoints: 1250000,
    status: "completed",
    improvement: 2.1,
    epoch: 150,
    loss: 0.032,
  },
  {
    id: "t2",
    timestamp: "2026-03-03T11:30:00Z",
    model: "DealVerdict v2.8",
    accuracy: 91.7,
    dataPoints: 890000,
    status: "completed",
    improvement: 1.5,
    epoch: 120,
    loss: 0.045,
  },
  {
    id: "t3",
    timestamp: "2026-03-03T11:58:00Z",
    model: "FakeDiscount v1.9",
    accuracy: 88.3,
    dataPoints: 450000,
    status: "training",
    improvement: 3.2,
    epoch: 85,
    loss: 0.058,
  },
  {
    id: "t4",
    timestamp: "2026-03-03T11:00:00Z",
    model: "SimilarProducts v2.1",
    accuracy: 86.9,
    dataPoints: 2100000,
    status: "completed",
    improvement: 0.8,
    epoch: 200,
    loss: 0.067,
  },
  {
    id: "t5",
    timestamp: "2026-03-03T10:00:00Z",
    model: "PriceForecast v4.0",
    accuracy: 92.5,
    dataPoints: 3200000,
    status: "completed",
    improvement: 4.1,
    epoch: 300,
    loss: 0.028,
  },
]

export const aiDatasets = [
  { name: "Price Snapshots", records: 12500000, lastUpdated: "2 min ago", growth: "+24K/hr" },
  { name: "Product Catalog", records: 2800000, lastUpdated: "5 min ago", growth: "+1.2K/hr" },
  { name: "Deal Verdicts", records: 890000, lastUpdated: "30 min ago", growth: "+500/hr" },
  { name: "User Alerts", records: 145000, lastUpdated: "1 min ago", growth: "+89/hr" },
  { name: "Discount Signals", records: 3200000, lastUpdated: "15 min ago", growth: "+3.5K/hr" },
  { name: "Store Prices", records: 8900000, lastUpdated: "1 min ago", growth: "+18K/hr" },
]
