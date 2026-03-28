// Product Generator - Creates 1000+ realistic products programmatically

// Local type definitions to avoid circular imports
interface PricePoint {
  date: string
  price: number
}

interface AIVerdict {
  verdict: "BUY" | "WAIT" | "OK"
  confidence: number
  explanation: string
  reasons: string[]
}

interface ProductSource {
  store: string
  storeFlag: string
  price: number
  currency: string
  url: string
  country: string
}

interface Product {
  id: string
  title: string
  slug: string
  brand: string
  category: string
  subcategory?: string
  image: string
  currentPrice: number
  originalPrice: number
  currency: string
  discount: number
  store: string
  storeFlag: string
  country: string
  rating: number
  reviews: number
  priceHistory: PricePoint[]
  aiVerdict: AIVerdict
  isFakeDiscount: boolean
  fakeDiscountReason?: string
  dropProbability: number
  lastChecked: string
  sources: ProductSource[]
  tags?: string[]
  inStock: boolean
  specifications?: Record<string, string>
}

// Seeded random for consistent data
function seededRandom(seed: number): () => number {
  return function() {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

// Generate price history
function generatePriceHistory(basePrice: number, seed: number): PricePoint[] {
  const points: PricePoint[] = []
  const random = seededRandom(seed)
  
  for (let i = 90; i >= 0; i--) {
    const variance = (random() - 0.4) * basePrice * 0.15
    const price = Math.round((basePrice + variance) * 100) / 100
    const d = new Date(2026, 2, 3)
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

// Generate AI verdict based on discount and price
function generateVerdict(discount: number, random: () => number): AIVerdict {
  let verdict: "BUY" | "WAIT" | "OK"
  let confidence: number
  let explanation: string
  let reasons: string[]

  if (discount >= 25) {
    verdict = "BUY"
    confidence = 0.85 + random() * 0.1
    explanation = `Excellent deal with ${discount}% off. This is close to the lowest price we've tracked.`
    reasons = [
      "Significant discount on current model",
      "Price is below 6-month average",
      "Strong value for money"
    ]
  } else if (discount >= 15) {
    verdict = "BUY"
    confidence = 0.75 + random() * 0.1
    explanation = `Good discount of ${discount}%. Worth buying if you need it now.`
    reasons = [
      "Decent discount available",
      "Price trending downward",
      "Good time to purchase"
    ]
  } else if (discount >= 10) {
    verdict = "OK"
    confidence = 0.65 + random() * 0.1
    explanation = `${discount}% off is decent but not exceptional. Buy if urgent.`
    reasons = [
      "Moderate discount",
      "Wait if you can for better deals",
      "Fair price point"
    ]
  } else if (discount >= 5) {
    verdict = "WAIT"
    confidence = 0.70 + random() * 0.1
    explanation = `Only ${discount}% off. Historical data suggests better deals coming.`
    reasons = [
      "Small discount",
      "Better deals expected",
      "Price may drop further"
    ]
  } else {
    verdict = "WAIT"
    confidence = 0.80 + random() * 0.1
    explanation = "No significant discount. Wait for sales events."
    reasons = [
      "Near full price",
      "Major sales events approaching",
      "Hold off for now"
    ]
  }

  return { verdict, confidence: Math.round(confidence * 100) / 100, explanation, reasons }
}

// Slugify string
function slugify(text: string): string {
  return text.toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

// Product templates by category
interface ProductTemplate {
  category: string
  subcategory: string
  brands: { name: string; priceMultiplier: number }[]
  products: {
    base: string
    variants: string[]
    basePrice: number
    tags: string[]
  }[]
  stores: { name: string; flag: string; country: string }[]
}

const productTemplates: ProductTemplate[] = [
  // SMARTPHONES
  {
    category: "Smartphones",
    subcategory: "Flagship",
    brands: [
      { name: "Apple", priceMultiplier: 1.2 },
      { name: "Samsung", priceMultiplier: 1.1 },
      { name: "Google", priceMultiplier: 1.0 },
      { name: "OnePlus", priceMultiplier: 0.85 },
      { name: "Xiaomi", priceMultiplier: 0.7 },
      { name: "Sony", priceMultiplier: 1.15 },
      { name: "Motorola", priceMultiplier: 0.8 },
      { name: "OPPO", priceMultiplier: 0.75 },
      { name: "Vivo", priceMultiplier: 0.7 },
      { name: "Realme", priceMultiplier: 0.6 },
    ],
    products: [
      { base: "Pro Max", variants: ["128GB", "256GB", "512GB", "1TB"], basePrice: 999, tags: ["5G", "Flagship", "Premium Camera"] },
      { base: "Pro", variants: ["128GB", "256GB", "512GB"], basePrice: 849, tags: ["5G", "Pro Features", "Fast Charging"] },
      { base: "Ultra", variants: ["256GB", "512GB"], basePrice: 1199, tags: ["5G", "S Pen", "200MP Camera"] },
      { base: "Plus", variants: ["128GB", "256GB"], basePrice: 699, tags: ["5G", "Large Screen", "Great Value"] },
      { base: "Standard", variants: ["64GB", "128GB", "256GB"], basePrice: 599, tags: ["5G", "Balanced", "All-Day Battery"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "Amazon UK", flag: "🇬🇧", country: "United Kingdom" },
      { name: "Amazon DE", flag: "🇩🇪", country: "Germany" },
      { name: "Flipkart", flag: "🇮🇳", country: "India" },
      { name: "JD.com", flag: "🇨🇳", country: "China" },
    ],
  },
  {
    category: "Smartphones",
    subcategory: "Mid-range",
    brands: [
      { name: "Samsung", priceMultiplier: 1.0 },
      { name: "Xiaomi", priceMultiplier: 0.8 },
      { name: "Motorola", priceMultiplier: 0.85 },
      { name: "OnePlus", priceMultiplier: 0.95 },
      { name: "Realme", priceMultiplier: 0.75 },
      { name: "POCO", priceMultiplier: 0.7 },
      { name: "Nokia", priceMultiplier: 0.8 },
      { name: "Nothing", priceMultiplier: 0.9 },
    ],
    products: [
      { base: "5G", variants: ["128GB", "256GB"], basePrice: 399, tags: ["5G", "Value", "Good Camera"] },
      { base: "Pro", variants: ["128GB", "256GB"], basePrice: 449, tags: ["5G", "AMOLED", "Fast Charging"] },
      { base: "Lite", variants: ["64GB", "128GB"], basePrice: 299, tags: ["5G", "Budget Friendly"] },
      { base: "Max", variants: ["128GB", "256GB"], basePrice: 379, tags: ["Large Battery", "Big Screen"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Amazon IN", flag: "🇮🇳", country: "India" },
      { name: "Flipkart", flag: "🇮🇳", country: "India" },
      { name: "AliExpress", flag: "🌍", country: "Global" },
    ],
  },
  // LAPTOPS
  {
    category: "Laptops",
    subcategory: "Gaming",
    brands: [
      { name: "ASUS ROG", priceMultiplier: 1.1 },
      { name: "MSI", priceMultiplier: 1.05 },
      { name: "Razer", priceMultiplier: 1.3 },
      { name: "Alienware", priceMultiplier: 1.25 },
      { name: "Lenovo Legion", priceMultiplier: 1.0 },
      { name: "Acer Predator", priceMultiplier: 0.95 },
      { name: "HP Omen", priceMultiplier: 1.0 },
      { name: "Gigabyte Aorus", priceMultiplier: 1.05 },
    ],
    products: [
      { base: "RTX 4090", variants: ["32GB RAM", "64GB RAM"], basePrice: 2999, tags: ["RTX 4090", "Gaming Beast", "4K Gaming"] },
      { base: "RTX 4080", variants: ["16GB RAM", "32GB RAM"], basePrice: 2199, tags: ["RTX 4080", "High-End", "240Hz"] },
      { base: "RTX 4070", variants: ["16GB RAM", "32GB RAM"], basePrice: 1599, tags: ["RTX 4070", "Great Value", "165Hz"] },
      { base: "RTX 4060", variants: ["16GB RAM"], basePrice: 1299, tags: ["RTX 4060", "Entry Gaming", "1080p"] },
      { base: "RTX 4050", variants: ["8GB RAM", "16GB RAM"], basePrice: 999, tags: ["RTX 4050", "Budget Gaming"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Newegg", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "Amazon UK", flag: "🇬🇧", country: "United Kingdom" },
      { name: "Amazon DE", flag: "🇩🇪", country: "Germany" },
    ],
  },
  {
    category: "Laptops",
    subcategory: "Ultrabook",
    brands: [
      { name: "Apple MacBook", priceMultiplier: 1.4 },
      { name: "Dell XPS", priceMultiplier: 1.2 },
      { name: "Lenovo ThinkPad", priceMultiplier: 1.1 },
      { name: "HP Spectre", priceMultiplier: 1.15 },
      { name: "ASUS ZenBook", priceMultiplier: 1.0 },
      { name: "Microsoft Surface", priceMultiplier: 1.25 },
      { name: "LG Gram", priceMultiplier: 1.1 },
      { name: "Samsung Galaxy Book", priceMultiplier: 1.05 },
    ],
    products: [
      { base: "Pro 16\"", variants: ["16GB RAM", "32GB RAM", "64GB RAM"], basePrice: 1999, tags: ["M3 Pro", "16\"", "All-Day Battery"] },
      { base: "Pro 14\"", variants: ["16GB RAM", "32GB RAM"], basePrice: 1699, tags: ["M3 Pro", "14\"", "Portable Power"] },
      { base: "Air 15\"", variants: ["8GB RAM", "16GB RAM", "24GB RAM"], basePrice: 1199, tags: ["M3", "Thin & Light", "Fanless"] },
      { base: "Air 13\"", variants: ["8GB RAM", "16GB RAM"], basePrice: 999, tags: ["M3", "Ultra Portable", "Silent"] },
    ],
    stores: [
      { name: "Apple Store", flag: "🇺🇸", country: "United States" },
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "Amazon UK", flag: "🇬🇧", country: "United Kingdom" },
    ],
  },
  // HEADPHONES & AUDIO
  {
    category: "Audio",
    subcategory: "Headphones",
    brands: [
      { name: "Sony", priceMultiplier: 1.15 },
      { name: "Bose", priceMultiplier: 1.2 },
      { name: "Apple", priceMultiplier: 1.3 },
      { name: "Sennheiser", priceMultiplier: 1.25 },
      { name: "Audio-Technica", priceMultiplier: 1.0 },
      { name: "Beyerdynamic", priceMultiplier: 1.1 },
      { name: "JBL", priceMultiplier: 0.85 },
      { name: "Skullcandy", priceMultiplier: 0.7 },
      { name: "Beats", priceMultiplier: 1.0 },
      { name: "Bang & Olufsen", priceMultiplier: 1.5 },
    ],
    products: [
      { base: "ANC Flagship", variants: ["Black", "White", "Silver"], basePrice: 349, tags: ["ANC", "Premium", "30hr Battery"] },
      { base: "Studio Pro", variants: ["Black", "White"], basePrice: 299, tags: ["Studio Quality", "Hi-Res", "Comfortable"] },
      { base: "Wireless Plus", variants: ["Black", "Blue", "Red"], basePrice: 199, tags: ["Wireless", "Long Battery", "Foldable"] },
      { base: "Sport", variants: ["Black", "Gray"], basePrice: 149, tags: ["IPX4", "Secure Fit", "Sweat Resistant"] },
      { base: "Budget ANC", variants: ["Black"], basePrice: 99, tags: ["ANC", "Value", "Compact"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "Amazon UK", flag: "🇬🇧", country: "United Kingdom" },
      { name: "Amazon DE", flag: "🇩🇪", country: "Germany" },
      { name: "Amazon JP", flag: "🇯🇵", country: "Japan" },
    ],
  },
  {
    category: "Audio",
    subcategory: "Earbuds",
    brands: [
      { name: "Apple AirPods", priceMultiplier: 1.3 },
      { name: "Samsung Galaxy Buds", priceMultiplier: 1.0 },
      { name: "Sony", priceMultiplier: 1.15 },
      { name: "Google Pixel Buds", priceMultiplier: 1.0 },
      { name: "Jabra", priceMultiplier: 1.05 },
      { name: "Nothing Ear", priceMultiplier: 0.85 },
      { name: "OnePlus Buds", priceMultiplier: 0.8 },
      { name: "Anker Soundcore", priceMultiplier: 0.6 },
      { name: "JBL", priceMultiplier: 0.75 },
      { name: "Beats Fit", priceMultiplier: 1.1 },
    ],
    products: [
      { base: "Pro 2", variants: ["USB-C"], basePrice: 249, tags: ["ANC", "Spatial Audio", "MagSafe"] },
      { base: "Pro", variants: ["Black", "White"], basePrice: 179, tags: ["ANC", "Hi-Res", "Touch Controls"] },
      { base: "Standard", variants: ["Black", "White", "Color"], basePrice: 129, tags: ["Wireless", "Long Battery"] },
      { base: "Sport", variants: ["Black"], basePrice: 99, tags: ["IPX5", "Secure Fit", "Sports"] },
      { base: "Budget", variants: ["Black", "White"], basePrice: 49, tags: ["Value", "Good Sound"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Apple Store", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "Amazon UK", flag: "🇬🇧", country: "United Kingdom" },
    ],
  },
  // TVs
  {
    category: "TVs",
    subcategory: "OLED",
    brands: [
      { name: "LG", priceMultiplier: 1.0 },
      { name: "Sony", priceMultiplier: 1.2 },
      { name: "Samsung", priceMultiplier: 1.15 },
      { name: "Panasonic", priceMultiplier: 1.1 },
      { name: "Philips", priceMultiplier: 0.95 },
      { name: "Vizio", priceMultiplier: 0.8 },
    ],
    products: [
      { base: "OLED 4K 77\"", variants: ["2024 Model"], basePrice: 2499, tags: ["77\"", "OLED", "4K", "HDR10+"] },
      { base: "OLED 4K 65\"", variants: ["2024 Model", "2023 Model"], basePrice: 1699, tags: ["65\"", "OLED", "4K", "Dolby Vision"] },
      { base: "OLED 4K 55\"", variants: ["2024 Model", "2023 Model"], basePrice: 1299, tags: ["55\"", "OLED", "4K", "Gaming"] },
      { base: "OLED 4K 48\"", variants: ["2024 Model"], basePrice: 899, tags: ["48\"", "OLED", "4K", "Desktop Monitor"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "Costco", flag: "🇺🇸", country: "United States" },
      { name: "Amazon UK", flag: "🇬🇧", country: "United Kingdom" },
      { name: "Amazon DE", flag: "🇩🇪", country: "Germany" },
    ],
  },
  {
    category: "TVs",
    subcategory: "QLED",
    brands: [
      { name: "Samsung", priceMultiplier: 1.0 },
      { name: "TCL", priceMultiplier: 0.7 },
      { name: "Hisense", priceMultiplier: 0.65 },
      { name: "Sony", priceMultiplier: 1.1 },
      { name: "Vizio", priceMultiplier: 0.75 },
    ],
    products: [
      { base: "QLED 4K 85\"", variants: ["2024 Model"], basePrice: 1999, tags: ["85\"", "QLED", "4K", "Mini LED"] },
      { base: "QLED 4K 75\"", variants: ["2024 Model"], basePrice: 1499, tags: ["75\"", "QLED", "4K", "120Hz"] },
      { base: "QLED 4K 65\"", variants: ["2024 Model", "2023 Model"], basePrice: 999, tags: ["65\"", "QLED", "4K", "HDR"] },
      { base: "QLED 4K 55\"", variants: ["2024 Model", "2023 Model"], basePrice: 699, tags: ["55\"", "QLED", "4K"] },
      { base: "QLED 4K 50\"", variants: ["2024 Model"], basePrice: 499, tags: ["50\"", "QLED", "4K", "Budget"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "Walmart", flag: "🇺🇸", country: "United States" },
      { name: "Costco", flag: "🇺🇸", country: "United States" },
    ],
  },
  // GAMING
  {
    category: "Gaming",
    subcategory: "Consoles",
    brands: [
      { name: "Sony PlayStation", priceMultiplier: 1.0 },
      { name: "Microsoft Xbox", priceMultiplier: 1.0 },
      { name: "Nintendo", priceMultiplier: 0.9 },
    ],
    products: [
      { base: "5 Pro", variants: ["Digital", "Disc"], basePrice: 699, tags: ["4K", "120fps", "Ray Tracing"] },
      { base: "5 Slim", variants: ["Digital", "Disc"], basePrice: 449, tags: ["Next-Gen", "SSD", "Compact"] },
      { base: "Series X", variants: ["1TB", "2TB"], basePrice: 499, tags: ["4K", "Game Pass", "BC"] },
      { base: "Series S", variants: ["512GB", "1TB"], basePrice: 299, tags: ["1440p", "Digital Only", "Compact"] },
      { base: "Switch 2", variants: ["Standard", "OLED"], basePrice: 399, tags: ["Hybrid", "Portable", "OLED"] },
      { base: "Switch Lite", variants: ["Multiple Colors"], basePrice: 199, tags: ["Portable", "Budget", "Handheld"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "GameStop", flag: "🇺🇸", country: "United States" },
      { name: "Walmart", flag: "🇺🇸", country: "United States" },
      { name: "Amazon UK", flag: "🇬🇧", country: "United Kingdom" },
    ],
  },
  {
    category: "Gaming",
    subcategory: "Accessories",
    brands: [
      { name: "Sony DualSense", priceMultiplier: 1.0 },
      { name: "Xbox", priceMultiplier: 0.95 },
      { name: "Nintendo Pro", priceMultiplier: 1.0 },
      { name: "Scuf", priceMultiplier: 1.5 },
      { name: "PowerA", priceMultiplier: 0.6 },
      { name: "8BitDo", priceMultiplier: 0.7 },
    ],
    products: [
      { base: "Controller Elite", variants: ["Black", "White"], basePrice: 179, tags: ["Pro Controller", "Paddles", "Custom"] },
      { base: "Controller Standard", variants: ["Multiple Colors"], basePrice: 69, tags: ["Wireless", "Haptic Feedback"] },
      { base: "Charging Dock", variants: ["Dual", "Single"], basePrice: 29, tags: ["Fast Charge", "LED Indicator"] },
      { base: "Headset", variants: ["Black", "White"], basePrice: 99, tags: ["7.1 Surround", "Wireless", "Mic"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "GameStop", flag: "🇺🇸", country: "United States" },
    ],
  },
  // CAMERAS
  {
    category: "Cameras",
    subcategory: "Mirrorless",
    brands: [
      { name: "Sony Alpha", priceMultiplier: 1.15 },
      { name: "Canon EOS", priceMultiplier: 1.1 },
      { name: "Nikon Z", priceMultiplier: 1.05 },
      { name: "Fujifilm X", priceMultiplier: 1.0 },
      { name: "Panasonic Lumix", priceMultiplier: 0.95 },
      { name: "OM System", priceMultiplier: 0.9 },
    ],
    products: [
      { base: "Full Frame Pro", variants: ["Body Only", "Kit Lens"], basePrice: 3499, tags: ["Full Frame", "8K Video", "Pro AF"] },
      { base: "Full Frame", variants: ["Body Only", "Kit Lens"], basePrice: 2199, tags: ["Full Frame", "4K60", "IBIS"] },
      { base: "APS-C Pro", variants: ["Body Only", "Kit Lens"], basePrice: 1499, tags: ["APS-C", "Fast Burst", "Compact"] },
      { base: "APS-C", variants: ["Body Only", "Kit Lens"], basePrice: 899, tags: ["APS-C", "Beginner", "Vlogging"] },
      { base: "Entry Level", variants: ["Kit Lens"], basePrice: 599, tags: ["Entry", "Compact", "Easy to Use"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "B&H Photo", flag: "🇺🇸", country: "United States" },
      { name: "Adorama", flag: "🇺🇸", country: "United States" },
      { name: "Amazon UK", flag: "🇬🇧", country: "United Kingdom" },
      { name: "Amazon JP", flag: "🇯🇵", country: "Japan" },
    ],
  },
  // HOME APPLIANCES
  {
    category: "Home",
    subcategory: "Robot Vacuums",
    brands: [
      { name: "iRobot Roomba", priceMultiplier: 1.2 },
      { name: "Roborock", priceMultiplier: 1.0 },
      { name: "Ecovacs Deebot", priceMultiplier: 0.9 },
      { name: "Shark", priceMultiplier: 0.85 },
      { name: "Eufy", priceMultiplier: 0.7 },
      { name: "Dreame", priceMultiplier: 0.8 },
      { name: "Neato", priceMultiplier: 0.95 },
    ],
    products: [
      { base: "Premium Self-Empty", variants: ["Black", "White"], basePrice: 999, tags: ["Self-Empty", "Mop", "AI Navigation"] },
      { base: "Mid-Range", variants: ["Black"], basePrice: 599, tags: ["LiDAR", "App Control", "Auto Recharge"] },
      { base: "Budget Smart", variants: ["Black", "White"], basePrice: 349, tags: ["Smart Mapping", "Alexa", "Long Battery"] },
      { base: "Entry Level", variants: ["Black"], basePrice: 199, tags: ["Basic", "Quiet", "Pet Hair"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "Target", flag: "🇺🇸", country: "United States" },
      { name: "Amazon UK", flag: "🇬🇧", country: "United Kingdom" },
    ],
  },
  {
    category: "Home",
    subcategory: "Vacuums",
    brands: [
      { name: "Dyson", priceMultiplier: 1.3 },
      { name: "Shark", priceMultiplier: 0.85 },
      { name: "Bissell", priceMultiplier: 0.7 },
      { name: "Miele", priceMultiplier: 1.2 },
      { name: "LG", priceMultiplier: 1.0 },
      { name: "Samsung Jet", priceMultiplier: 0.95 },
      { name: "Tineco", priceMultiplier: 0.8 },
    ],
    products: [
      { base: "Cordless Pro", variants: ["Complete", "Standard"], basePrice: 699, tags: ["Cordless", "Laser Detect", "60min"] },
      { base: "Cordless", variants: ["Standard"], basePrice: 449, tags: ["Cordless", "Powerful", "HEPA"] },
      { base: "Wet/Dry", variants: ["Deluxe", "Standard"], basePrice: 399, tags: ["Wet/Dry", "Self-Clean", "Multi-Surface"] },
      { base: "Upright", variants: ["Pet", "Standard"], basePrice: 299, tags: ["Corded", "Strong Suction", "Large Capacity"] },
      { base: "Handheld", variants: ["Black"], basePrice: 149, tags: ["Handheld", "Car", "Quick Clean"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "Dyson.com", flag: "🇺🇸", country: "United States" },
      { name: "Target", flag: "🇺🇸", country: "United States" },
    ],
  },
  // KITCHEN
  {
    category: "Kitchen",
    subcategory: "Coffee Machines",
    brands: [
      { name: "Breville", priceMultiplier: 1.2 },
      { name: "De'Longhi", priceMultiplier: 1.1 },
      { name: "Nespresso", priceMultiplier: 1.0 },
      { name: "Philips", priceMultiplier: 0.9 },
      { name: "Jura", priceMultiplier: 1.5 },
      { name: "Mr. Coffee", priceMultiplier: 0.5 },
      { name: "Keurig", priceMultiplier: 0.7 },
      { name: "Ninja", priceMultiplier: 0.8 },
    ],
    products: [
      { base: "Automatic Espresso", variants: ["Silver", "Black"], basePrice: 899, tags: ["Automatic", "Built-in Grinder", "App"] },
      { base: "Semi-Automatic", variants: ["Silver"], basePrice: 599, tags: ["Semi-Auto", "Steam Wand", "PID"] },
      { base: "Capsule Pro", variants: ["Black", "Silver"], basePrice: 299, tags: ["Capsule", "Milk Frother", "Quick"] },
      { base: "Capsule", variants: ["Multiple Colors"], basePrice: 149, tags: ["Capsule", "Compact", "Fast"] },
      { base: "Drip", variants: ["12 Cup", "10 Cup"], basePrice: 79, tags: ["Drip", "Programmable", "Keep Warm"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Williams Sonoma", flag: "🇺🇸", country: "United States" },
      { name: "Sur La Table", flag: "🇺🇸", country: "United States" },
      { name: "Amazon UK", flag: "🇬🇧", country: "United Kingdom" },
    ],
  },
  {
    category: "Kitchen",
    subcategory: "Air Fryers",
    brands: [
      { name: "Ninja", priceMultiplier: 1.0 },
      { name: "Philips", priceMultiplier: 1.1 },
      { name: "Cosori", priceMultiplier: 0.8 },
      { name: "Instant Pot", priceMultiplier: 0.9 },
      { name: "Cuisinart", priceMultiplier: 1.05 },
      { name: "GoWise", priceMultiplier: 0.6 },
      { name: "Chefman", priceMultiplier: 0.7 },
    ],
    products: [
      { base: "Dual Zone XL", variants: ["10 Qt", "8 Qt"], basePrice: 199, tags: ["Dual Zone", "XL Capacity", "6-in-1"] },
      { base: "Digital Pro", variants: ["6 Qt", "8 Qt"], basePrice: 149, tags: ["Digital", "Multiple Presets", "LED"] },
      { base: "Standard", variants: ["4 Qt", "5 Qt"], basePrice: 89, tags: ["Compact", "Easy Clean", "Fast"] },
      { base: "Toaster Oven Combo", variants: ["Large", "Medium"], basePrice: 249, tags: ["Combo", "12-in-1", "Convection"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Target", flag: "🇺🇸", country: "United States" },
      { name: "Walmart", flag: "🇺🇸", country: "United States" },
      { name: "Kohl's", flag: "🇺🇸", country: "United States" },
    ],
  },
  // WEARABLES
  {
    category: "Wearables",
    subcategory: "Smartwatches",
    brands: [
      { name: "Apple Watch", priceMultiplier: 1.3 },
      { name: "Samsung Galaxy Watch", priceMultiplier: 1.0 },
      { name: "Google Pixel Watch", priceMultiplier: 1.1 },
      { name: "Garmin", priceMultiplier: 1.15 },
      { name: "Fitbit", priceMultiplier: 0.8 },
      { name: "Amazfit", priceMultiplier: 0.6 },
      { name: "TicWatch", priceMultiplier: 0.7 },
    ],
    products: [
      { base: "Ultra", variants: ["49mm", "47mm"], basePrice: 799, tags: ["Titanium", "GPS", "Dive Computer"] },
      { base: "Pro", variants: ["45mm", "41mm"], basePrice: 449, tags: ["Always-On", "ECG", "GPS"] },
      { base: "Standard", variants: ["44mm", "40mm"], basePrice: 299, tags: ["Health Tracking", "GPS", "Water Resistant"] },
      { base: "SE", variants: ["44mm", "40mm"], basePrice: 199, tags: ["Budget", "Fitness", "Notifications"] },
      { base: "Fitness Band", variants: ["S/M", "M/L"], basePrice: 99, tags: ["Slim", "Sleep Track", "Steps"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Apple Store", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "Amazon UK", flag: "🇬🇧", country: "United Kingdom" },
    ],
  },
  // MONITORS
  {
    category: "Monitors",
    subcategory: "Gaming",
    brands: [
      { name: "LG UltraGear", priceMultiplier: 1.0 },
      { name: "Samsung Odyssey", priceMultiplier: 1.05 },
      { name: "ASUS ROG", priceMultiplier: 1.1 },
      { name: "Alienware", priceMultiplier: 1.2 },
      { name: "MSI", priceMultiplier: 0.95 },
      { name: "Acer Predator", priceMultiplier: 0.9 },
      { name: "BenQ", priceMultiplier: 1.0 },
      { name: "Gigabyte", priceMultiplier: 0.85 },
    ],
    products: [
      { base: "4K 144Hz 32\"", variants: ["IPS", "OLED"], basePrice: 999, tags: ["4K", "144Hz", "32\"", "HDR600"] },
      { base: "1440p 240Hz 27\"", variants: ["IPS", "OLED"], basePrice: 699, tags: ["1440p", "240Hz", "27\"", "1ms"] },
      { base: "1440p 165Hz 27\"", variants: ["IPS"], basePrice: 349, tags: ["1440p", "165Hz", "27\"", "G-Sync"] },
      { base: "1080p 240Hz 25\"", variants: ["TN", "IPS"], basePrice: 279, tags: ["1080p", "240Hz", "25\"", "eSports"] },
      { base: "Ultrawide 34\"", variants: ["3440x1440"], basePrice: 599, tags: ["Ultrawide", "34\"", "Curved", "144Hz"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "Newegg", flag: "🇺🇸", country: "United States" },
      { name: "Micro Center", flag: "🇺🇸", country: "United States" },
    ],
  },
  {
    category: "Monitors",
    subcategory: "Productivity",
    brands: [
      { name: "Dell UltraSharp", priceMultiplier: 1.15 },
      { name: "LG", priceMultiplier: 1.0 },
      { name: "HP", priceMultiplier: 0.95 },
      { name: "BenQ", priceMultiplier: 1.05 },
      { name: "ASUS ProArt", priceMultiplier: 1.1 },
      { name: "Samsung", priceMultiplier: 0.9 },
      { name: "Philips", priceMultiplier: 0.85 },
    ],
    products: [
      { base: "4K 32\"", variants: ["USB-C", "HDMI"], basePrice: 549, tags: ["4K", "32\"", "Color Accurate", "sRGB 100%"] },
      { base: "4K 27\"", variants: ["USB-C", "HDMI"], basePrice: 399, tags: ["4K", "27\"", "USB-C Hub", "Pivot"] },
      { base: "1440p 27\"", variants: ["USB-C"], basePrice: 299, tags: ["1440p", "27\"", "75Hz", "Eye Care"] },
      { base: "Ultrawide 40\"", variants: ["5K2K"], basePrice: 1299, tags: ["5K2K", "40\"", "Curved", "Thunderbolt"] },
      { base: "Portable 15.6\"", variants: ["1080p", "4K"], basePrice: 199, tags: ["Portable", "USB-C", "Laptop Extender"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Dell.com", flag: "🇺🇸", country: "United States" },
      { name: "B&H Photo", flag: "🇺🇸", country: "United States" },
    ],
  },
  // TABLETS
  {
    category: "Tablets",
    subcategory: "Premium",
    brands: [
      { name: "Apple iPad", priceMultiplier: 1.3 },
      { name: "Samsung Galaxy Tab", priceMultiplier: 1.0 },
      { name: "Microsoft Surface", priceMultiplier: 1.15 },
    ],
    products: [
      { base: "Pro 13\"", variants: ["256GB", "512GB", "1TB"], basePrice: 1099, tags: ["M4", "OLED", "Apple Pencil Pro"] },
      { base: "Pro 11\"", variants: ["256GB", "512GB"], basePrice: 799, tags: ["M4", "OLED", "Compact Pro"] },
      { base: "Air", variants: ["64GB", "256GB"], basePrice: 599, tags: ["M2", "Liquid Retina", "Stage Manager"] },
      { base: "Standard", variants: ["64GB", "256GB"], basePrice: 449, tags: ["A14", "10.9\"", "USB-C"] },
      { base: "Mini", variants: ["64GB", "256GB"], basePrice: 499, tags: ["A15", "8.3\"", "Portable Pro"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Apple Store", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "Amazon UK", flag: "🇬🇧", country: "United Kingdom" },
    ],
  },
  // ACCESSORIES
  {
    category: "Accessories",
    subcategory: "Keyboards",
    brands: [
      { name: "Logitech", priceMultiplier: 1.0 },
      { name: "Razer", priceMultiplier: 1.1 },
      { name: "Corsair", priceMultiplier: 1.05 },
      { name: "SteelSeries", priceMultiplier: 1.0 },
      { name: "HyperX", priceMultiplier: 0.9 },
      { name: "Keychron", priceMultiplier: 0.85 },
      { name: "Anne Pro", priceMultiplier: 0.7 },
      { name: "Ducky", priceMultiplier: 0.95 },
    ],
    products: [
      { base: "Mechanical RGB Full", variants: ["Red Switch", "Blue Switch", "Brown Switch"], basePrice: 169, tags: ["Full Size", "RGB", "Hot-Swap"] },
      { base: "Mechanical TKL", variants: ["Red", "Brown"], basePrice: 129, tags: ["TKL", "Wireless", "RGB"] },
      { base: "Mechanical 75%", variants: ["Gateron", "Cherry"], basePrice: 99, tags: ["75%", "Compact", "Hot-Swap"] },
      { base: "Mechanical 60%", variants: ["Red", "Brown"], basePrice: 79, tags: ["60%", "Ultra Compact", "Portable"] },
      { base: "Wireless Office", variants: ["Full", "Compact"], basePrice: 49, tags: ["Quiet", "Multi-Device", "Long Battery"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "Newegg", flag: "🇺🇸", country: "United States" },
    ],
  },
  {
    category: "Accessories",
    subcategory: "Mice",
    brands: [
      { name: "Logitech G", priceMultiplier: 1.0 },
      { name: "Razer", priceMultiplier: 1.1 },
      { name: "SteelSeries", priceMultiplier: 1.0 },
      { name: "Corsair", priceMultiplier: 0.95 },
      { name: "Pulsar", priceMultiplier: 0.9 },
      { name: "Finalmouse", priceMultiplier: 1.3 },
      { name: "Glorious", priceMultiplier: 0.85 },
      { name: "Zowie", priceMultiplier: 0.8 },
    ],
    products: [
      { base: "Pro Wireless Ultralight", variants: ["Black", "White"], basePrice: 149, tags: ["Wireless", "< 60g", "25K DPI"] },
      { base: "Wireless Gaming", variants: ["Black"], basePrice: 99, tags: ["Wireless", "RGB", "8K Polling"] },
      { base: "Wired Gaming", variants: ["Black", "White"], basePrice: 69, tags: ["Wired", "Ultra-Light", "Fast"] },
      { base: "Ergonomic", variants: ["Black"], basePrice: 79, tags: ["Ergonomic", "Wireless", "Comfort"] },
      { base: "Budget Gaming", variants: ["Black"], basePrice: 39, tags: ["Budget", "RGB", "Good Value"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "Newegg", flag: "🇺🇸", country: "United States" },
    ],
  },
  // SMART HOME
  {
    category: "Smart Home",
    subcategory: "Speakers",
    brands: [
      { name: "Amazon Echo", priceMultiplier: 0.8 },
      { name: "Google Nest", priceMultiplier: 0.85 },
      { name: "Apple HomePod", priceMultiplier: 1.3 },
      { name: "Sonos", priceMultiplier: 1.2 },
      { name: "Bose", priceMultiplier: 1.15 },
    ],
    products: [
      { base: "Premium Speaker", variants: ["Black", "White"], basePrice: 299, tags: ["Hi-Fi", "Smart", "Multi-Room"] },
      { base: "Smart Speaker", variants: ["Charcoal", "White", "Color"], basePrice: 99, tags: ["Voice Assistant", "Smart Home Hub"] },
      { base: "Mini Speaker", variants: ["Multiple Colors"], basePrice: 49, tags: ["Compact", "Voice Control", "Budget"] },
      { base: "Display 10\"", variants: ["Black", "White"], basePrice: 199, tags: ["Display", "Video Calls", "Hub"] },
      { base: "Soundbar", variants: ["Black"], basePrice: 249, tags: ["TV Audio", "Dolby Atmos", "Voice"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "Target", flag: "🇺🇸", country: "United States" },
    ],
  },
  {
    category: "Smart Home",
    subcategory: "Lighting",
    brands: [
      { name: "Philips Hue", priceMultiplier: 1.2 },
      { name: "LIFX", priceMultiplier: 1.0 },
      { name: "Nanoleaf", priceMultiplier: 1.1 },
      { name: "Govee", priceMultiplier: 0.6 },
      { name: "Wyze", priceMultiplier: 0.5 },
      { name: "Sengled", priceMultiplier: 0.7 },
    ],
    products: [
      { base: "Starter Kit 4 Bulbs", variants: ["Color", "White"], basePrice: 179, tags: ["Starter Kit", "Hub", "App Control"] },
      { base: "Light Strip 2m", variants: ["Indoor", "Outdoor"], basePrice: 79, tags: ["LED Strip", "Color", "Music Sync"] },
      { base: "Smart Bulb 4-Pack", variants: ["Color", "White"], basePrice: 99, tags: ["E26", "16M Colors", "Voice"] },
      { base: "Panel Light Kit", variants: ["9 Panels", "4 Panels"], basePrice: 199, tags: ["Panels", "Modular", "RGB"] },
      { base: "Single Smart Bulb", variants: ["Color"], basePrice: 14, tags: ["Budget", "WiFi", "No Hub"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "Home Depot", flag: "🇺🇸", country: "United States" },
    ],
  },
  // DRONES
  {
    category: "Drones",
    subcategory: "Consumer",
    brands: [
      { name: "DJI", priceMultiplier: 1.0 },
      { name: "Autel", priceMultiplier: 0.95 },
      { name: "Skydio", priceMultiplier: 1.1 },
      { name: "Holy Stone", priceMultiplier: 0.4 },
      { name: "Potensic", priceMultiplier: 0.35 },
    ],
    products: [
      { base: "Pro Cinema", variants: ["Fly More Combo", "Standard"], basePrice: 1599, tags: ["Hasselblad", "5.1K", "46min Flight"] },
      { base: "Compact 4K", variants: ["Fly More Combo", "Standard"], basePrice: 749, tags: ["4K", "Foldable", "34min Flight"] },
      { base: "Mini 4K", variants: ["Fly More Combo", "Standard"], basePrice: 449, tags: ["< 249g", "4K", "No License"] },
      { base: "FPV Racing", variants: ["Combo"], basePrice: 999, tags: ["FPV", "150km/h", "Immersive"] },
      { base: "Beginner", variants: ["With Camera", "Basic"], basePrice: 99, tags: ["Beginner", "720p", "Safe"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "DJI Store", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "B&H Photo", flag: "🇺🇸", country: "United States" },
    ],
  },
  // SPORTS & FITNESS
  {
    category: "Sports",
    subcategory: "Running",
    brands: [
      { name: "Nike", priceMultiplier: 1.0 },
      { name: "Adidas", priceMultiplier: 0.95 },
      { name: "Asics", priceMultiplier: 0.9 },
      { name: "New Balance", priceMultiplier: 0.85 },
      { name: "Brooks", priceMultiplier: 0.9 },
      { name: "Hoka", priceMultiplier: 1.05 },
      { name: "On", priceMultiplier: 1.1 },
      { name: "Saucony", priceMultiplier: 0.85 },
    ],
    products: [
      { base: "Carbon Racing", variants: ["Men's", "Women's"], basePrice: 250, tags: ["Carbon Plate", "Marathon", "Elite"] },
      { base: "Daily Trainer", variants: ["Men's", "Women's"], basePrice: 150, tags: ["Cushioned", "Daily Run", "Versatile"] },
      { base: "Trail Running", variants: ["Men's", "Women's"], basePrice: 160, tags: ["Trail", "Grip", "Waterproof"] },
      { base: "Speed Trainer", variants: ["Men's", "Women's"], basePrice: 130, tags: ["Tempo", "Fast", "Responsive"] },
      { base: "Stability", variants: ["Men's", "Women's"], basePrice: 140, tags: ["Support", "Overpronation", "Comfort"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Nike.com", flag: "🇺🇸", country: "United States" },
      { name: "Running Warehouse", flag: "🇺🇸", country: "United States" },
      { name: "Fleet Feet", flag: "🇺🇸", country: "United States" },
    ],
  },
  {
    category: "Sports",
    subcategory: "Gym Equipment",
    brands: [
      { name: "Bowflex", priceMultiplier: 1.1 },
      { name: "NordicTrack", priceMultiplier: 1.15 },
      { name: "Peloton", priceMultiplier: 1.3 },
      { name: "Rogue", priceMultiplier: 1.0 },
      { name: "PowerBlock", priceMultiplier: 0.95 },
      { name: "Theragun", priceMultiplier: 1.0 },
      { name: "Hyperice", priceMultiplier: 1.05 },
    ],
    products: [
      { base: "Adjustable Dumbbells", variants: ["52.5 lb Pair", "24 lb Pair"], basePrice: 349, tags: ["Adjustable", "Space Saving", "5-52.5 lbs"] },
      { base: "Spin Bike", variants: ["Pro", "Standard"], basePrice: 1495, tags: ["Classes", "Leaderboard", "22\" Screen"] },
      { base: "Treadmill", variants: ["Commercial", "Home"], basePrice: 1999, tags: ["Incline", "iFit", "Folding"] },
      { base: "Percussion Massager", variants: ["Pro", "Mini"], basePrice: 299, tags: ["Muscle Recovery", "Deep Tissue", "Quiet"] },
      { base: "Resistance Bands Set", variants: ["Heavy", "Light"], basePrice: 49, tags: ["Set of 5", "Door Anchor", "Handles"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Dick's Sporting Goods", flag: "🇺🇸", country: "United States" },
      { name: "REI", flag: "🇺🇸", country: "United States" },
    ],
  },
  // BEAUTY & PERSONAL CARE
  {
    category: "Beauty",
    subcategory: "Hair Care",
    brands: [
      { name: "Dyson", priceMultiplier: 1.5 },
      { name: "GHD", priceMultiplier: 1.0 },
      { name: "T3", priceMultiplier: 0.9 },
      { name: "BaByliss", priceMultiplier: 0.8 },
      { name: "Revlon", priceMultiplier: 0.5 },
      { name: "Bio Ionic", priceMultiplier: 0.85 },
    ],
    products: [
      { base: "Hair Dryer Airwrap", variants: ["Complete", "Standard"], basePrice: 599, tags: ["Airwrap", "No Heat Damage", "Styling"] },
      { base: "Hair Dryer", variants: ["Pro", "Standard"], basePrice: 329, tags: ["Fast Dry", "Ionizing", "Lightweight"] },
      { base: "Straightener", variants: ["1\"", "1.5\""], basePrice: 179, tags: ["Ceramic", "LCD Display", "Fast Heat"] },
      { base: "Curling Iron", variants: ["1\"", "1.25\""], basePrice: 149, tags: ["Titanium", "Auto Shut-off", "Dual Voltage"] },
      { base: "One Step Dryer", variants: ["Standard"], basePrice: 49, tags: ["Brush Dryer", "Volume", "Budget"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Sephora", flag: "🇺🇸", country: "United States" },
      { name: "Ulta", flag: "🇺🇸", country: "United States" },
      { name: "Amazon UK", flag: "🇬🇧", country: "United Kingdom" },
    ],
  },
  // PC COMPONENTS
  {
    category: "Components",
    subcategory: "Graphics Cards",
    brands: [
      { name: "NVIDIA GeForce", priceMultiplier: 1.0 },
      { name: "AMD Radeon", priceMultiplier: 0.85 },
      { name: "ASUS TUF", priceMultiplier: 1.05 },
      { name: "MSI Gaming", priceMultiplier: 1.0 },
      { name: "EVGA", priceMultiplier: 0.95 },
      { name: "Gigabyte", priceMultiplier: 0.9 },
      { name: "Zotac", priceMultiplier: 0.85 },
    ],
    products: [
      { base: "RTX 4090", variants: ["OC", "Founder's"], basePrice: 1599, tags: ["4090", "24GB", "8K Gaming"] },
      { base: "RTX 4080 Super", variants: ["OC", "Standard"], basePrice: 999, tags: ["4080 Super", "16GB", "4K Gaming"] },
      { base: "RTX 4070 Ti Super", variants: ["OC", "Standard"], basePrice: 799, tags: ["4070 Ti Super", "16GB", "1440p"] },
      { base: "RTX 4070", variants: ["OC", "Standard"], basePrice: 549, tags: ["4070", "12GB", "DLSS 3"] },
      { base: "RTX 4060 Ti", variants: ["16GB", "8GB"], basePrice: 449, tags: ["4060 Ti", "1080p", "Value"] },
      { base: "RTX 4060", variants: ["8GB"], basePrice: 299, tags: ["4060", "Entry RTX", "Budget"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Newegg", flag: "🇺🇸", country: "United States" },
      { name: "Best Buy", flag: "🇺🇸", country: "United States" },
      { name: "Micro Center", flag: "🇺🇸", country: "United States" },
    ],
  },
  {
    category: "Components",
    subcategory: "Storage",
    brands: [
      { name: "Samsung", priceMultiplier: 1.15 },
      { name: "WD Black", priceMultiplier: 1.0 },
      { name: "Seagate", priceMultiplier: 0.9 },
      { name: "Crucial", priceMultiplier: 0.85 },
      { name: "SK Hynix", priceMultiplier: 0.9 },
      { name: "Sabrent", priceMultiplier: 0.8 },
      { name: "Kingston", priceMultiplier: 0.85 },
    ],
    products: [
      { base: "NVMe Gen5 2TB", variants: ["With Heatsink", "Standard"], basePrice: 289, tags: ["Gen5", "10,000 MB/s", "PCIe 5.0"] },
      { base: "NVMe Gen4 2TB", variants: ["Standard"], basePrice: 159, tags: ["Gen4", "7,000 MB/s", "Popular"] },
      { base: "NVMe Gen4 1TB", variants: ["Standard"], basePrice: 89, tags: ["Gen4", "1TB", "Value"] },
      { base: "SATA SSD 2TB", variants: ["Standard"], basePrice: 129, tags: ["SATA", "2TB", "Upgrade"] },
      { base: "HDD 8TB", variants: ["NAS", "Desktop"], basePrice: 149, tags: ["Mass Storage", "8TB", "Backup"] },
    ],
    stores: [
      { name: "Amazon US", flag: "🇺🇸", country: "United States" },
      { name: "Newegg", flag: "🇺🇸", country: "United States" },
      { name: "B&H Photo", flag: "🇺🇸", country: "United States" },
    ],
  },
]

// Image URLs by category
const categoryImages: Record<string, string[]> = {
  "Smartphones": [
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&h=400&fit=crop",
  ],
  "Laptops": [
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=400&fit=crop",
  ],
  "Audio": [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=400&fit=crop",
  ],
  "TVs": [
    "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1461151304267-38535e780c79?w=400&h=400&fit=crop",
  ],
  "Gaming": [
    "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=400&h=400&fit=crop",
  ],
  "Cameras": [
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=400&fit=crop",
  ],
  "Home": [
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=400&fit=crop",
  ],
  "Kitchen": [
    "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop",
  ],
  "Wearables": [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop",
  ],
  "Monitors": [
    "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=400&h=400&fit=crop",
  ],
  "Tablets": [
    "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=400&h=400&fit=crop",
  ],
  "Accessories": [
    "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1563297007-0686b7003af7?w=400&h=400&fit=crop",
  ],
  "Smart Home": [
    "https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?w=400&h=400&fit=crop",
  ],
  "Drones": [
    "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=400&h=400&fit=crop",
  ],
  "Sports": [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop",
  ],
  "Beauty": [
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop",
  ],
  "Components": [
    "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400&h=400&fit=crop",
  ],
}

// Generate products from templates
export function generateProducts(startId: number = 100): Product[] {
  const generatedProducts: Product[] = []
  let currentId = startId
  
  for (const template of productTemplates) {
    for (const brand of template.brands) {
      for (const productType of template.products) {
        for (const variant of productType.variants) {
          const random = seededRandom(currentId * 7)
          
          // Calculate price with brand multiplier and some randomness
          const basePrice = Math.round(productType.basePrice * brand.priceMultiplier * (0.9 + random() * 0.2))
          const discount = Math.floor(random() * 35) + 5 // 5-40% discount
          const currentPrice = Math.round(basePrice * (1 - discount / 100))
          
          // Pick a store
          const storeIndex = Math.floor(random() * template.stores.length)
          const store = template.stores[storeIndex]
          
          // Generate sources
          const sources: ProductSource[] = template.stores.slice(0, 3 + Math.floor(random() * 3)).map((s, i) => ({
            store: s.name,
            storeFlag: s.flag,
            price: Math.round(currentPrice * (1 + (i * 0.03) + (random() * 0.05))),
            currency: "USD",
            url: "#",
            country: s.country,
          }))
          
          // Determine if fake discount
          const isFakeDiscount = discount < 8 || (random() > 0.85 && discount < 20)
          
          // Get image
          const images = categoryImages[template.category] || categoryImages["Smartphones"]
          const imageIndex = Math.floor(random() * images.length)
          
          const title = `${brand.name} ${productType.base} ${variant}`
          
          const product: Product = {
            id: currentId.toString(),
            title,
            slug: slugify(title),
            brand: brand.name.split(" ")[0], // First word of brand
            category: template.category,
            subcategory: template.subcategory,
            image: images[imageIndex],
            currentPrice,
            originalPrice: basePrice,
            currency: "USD",
            discount,
            store: store.name,
            storeFlag: store.flag,
            country: store.country,
            rating: Math.round((3.5 + random() * 1.5) * 10) / 10,
            reviews: Math.floor(random() * 20000) + 100,
            priceHistory: generatePriceHistory(basePrice, currentId),
            aiVerdict: generateVerdict(discount, random),
            isFakeDiscount,
            fakeDiscountReason: isFakeDiscount ? "Discount may be inflated based on historical data" : undefined,
            dropProbability: Math.round(random() * 80) / 100,
            lastChecked: `${Math.floor(random() * 30) + 1} min ago`,
            sources,
            tags: productType.tags,
            inStock: random() > 0.1,
          }
          
          generatedProducts.push(product)
          currentId++
        }
      }
    }
  }
  
  return generatedProducts
}

// Export generated products (1000+)
export const generatedProducts = generateProducts(100)

// Category counts for generated products
export function getGeneratedCategoryCounts(): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const product of generatedProducts) {
    counts[product.category] = (counts[product.category] || 0) + 1
  }
  return counts
}
