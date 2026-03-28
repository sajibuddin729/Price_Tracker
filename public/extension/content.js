// PriceRadar Extension - Universal AI Content Script
// Works on ANY website to extract product information

(function() {
  'use strict';
  
  // Listen for messages from popup
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getProductInfo') {
      const productInfo = extractProductInfo();
      sendResponse({ success: !!productInfo, data: productInfo });
    }
    if (request.action === 'analyzeSelection') {
      const selectedText = window.getSelection().toString();
      sendResponse({ success: !!selectedText, text: selectedText });
    }
    return true;
  });
  
  // Universal product extraction using AI-like heuristics
  function extractProductInfo() {
    const hostname = window.location.hostname;
    
    // Try site-specific extraction first for known sites
    const siteSpecific = extractFromKnownSite(hostname);
    if (siteSpecific) return siteSpecific;
    
    // Fall back to universal AI extraction
    return extractUniversal();
  }
  
  // Known e-commerce site extraction
  function extractFromKnownSite(hostname) {
    try {
      if (hostname.includes('amazon')) return extractAmazon();
      if (hostname.includes('ebay')) return extractEbay();
      if (hostname.includes('aliexpress')) return extractAliExpress();
      if (hostname.includes('daraz')) return extractDaraz();
      if (hostname.includes('walmart')) return extractWalmart();
      if (hostname.includes('bestbuy')) return extractBestBuy();
      if (hostname.includes('target')) return extractTarget();
      if (hostname.includes('flipkart')) return extractFlipkart();
      if (hostname.includes('newegg')) return extractNewegg();
      if (hostname.includes('shopify')) return extractShopify();
      if (hostname.includes('woocommerce')) return extractWooCommerce();
    } catch (e) {
      console.log('PriceRadar: Site-specific extraction failed:', e);
    }
    return null;
  }
  
  // Universal AI-powered extraction for ANY website
  function extractUniversal() {
    console.log('PriceRadar: Using universal AI extraction');
    
    // Extract title using multiple strategies
    const title = extractTitle();
    if (!title) return null;
    
    // Extract prices from the page
    const prices = extractPrices();
    if (prices.length === 0) return null;
    
    // Get the most likely current price (lowest non-shipping price)
    const currentPrice = prices[0];
    const originalPrice = prices.length > 1 ? Math.max(...prices) : currentPrice * 1.2;
    
    // Extract image
    const image = extractMainImage();
    
    // Detect store name
    const store = extractStoreName();
    
    // Detect category using AI keywords
    const category = detectCategory(title);
    
    // Calculate discount
    const discount = originalPrice > currentPrice 
      ? Math.round((1 - currentPrice / originalPrice) * 100) 
      : 0;
    
    return {
      title: title.substring(0, 200),
      currentPrice,
      originalPrice: Math.round(originalPrice * 100) / 100,
      discount,
      image,
      store,
      category,
      url: window.location.href,
      extractionMethod: 'universal-ai'
    };
  }
  
  // AI-powered title extraction
  function extractTitle() {
    // Priority 1: OG meta tags
    const ogTitle = document.querySelector('meta[property="og:title"]')?.content;
    if (ogTitle && ogTitle.length > 10) return cleanTitle(ogTitle);
    
    // Priority 2: Product-specific elements
    const productSelectors = [
      '[data-testid*="title"]',
      '[data-testid*="product"]',
      '[class*="product-title"]',
      '[class*="product_title"]',
      '[class*="productTitle"]',
      '[class*="item-title"]',
      '[class*="itemTitle"]',
      '[itemprop="name"]',
      '[class*="pdp-title"]',
      '[class*="product-name"]',
      '[class*="productName"]',
      'h1[class*="title"]',
      'h1[class*="name"]',
      '.product-title',
      '.product-name',
      '#productTitle',
      '#product-title',
      '.title h1',
      '.name h1',
      '[class*="heading"] h1',
      'article h1',
      'main h1'
    ];
    
    for (const selector of productSelectors) {
      const el = document.querySelector(selector);
      if (el && el.textContent.trim().length > 5) {
        return cleanTitle(el.textContent);
      }
    }
    
    // Priority 3: First h1 on page
    const h1 = document.querySelector('h1');
    if (h1 && h1.textContent.trim().length > 5) {
      return cleanTitle(h1.textContent);
    }
    
    // Priority 4: Document title
    const docTitle = document.title;
    if (docTitle && docTitle.length > 5) {
      return cleanTitle(docTitle);
    }
    
    return null;
  }
  
  // Clean and normalize title
  function cleanTitle(title) {
    return title
      .replace(/[\n\r\t]+/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/\s*[-|:]\s*(Amazon|eBay|AliExpress|Daraz|Walmart|Best Buy|Target|Flipkart|Newegg).*$/i, '')
      .replace(/\s*[-|:]\s*(Buy|Shop|Order|Online|Home|Store).*$/i, '')
      .trim();
  }
  
  // AI-powered price extraction - supports ALL currencies
  function extractPrices() {
    const prices = [];
    
    // Currency patterns for worldwide currencies
    const currencyPatterns = [
      /\$\s*([\d,]+(?:\.\d{1,2})?)/g,           // USD, CAD, AUD, etc: $99.99
      /USD\s*([\d,]+(?:\.\d{1,2})?)/gi,         // USD 99.99
      /€\s*([\d,]+(?:[.,]\d{1,2})?)/g,          // EUR: €99,99 or €99.99
      /EUR\s*([\d,]+(?:[.,]\d{1,2})?)/gi,       // EUR 99.99
      /£\s*([\d,]+(?:\.\d{1,2})?)/g,            // GBP: £99.99
      /GBP\s*([\d,]+(?:\.\d{1,2})?)/gi,         // GBP 99.99
      /₹\s*([\d,]+(?:\.\d{1,2})?)/g,            // INR: ₹9,999
      /INR\s*([\d,]+(?:\.\d{1,2})?)/gi,         // INR 9999
      /Rs\.?\s*([\d,]+(?:\.\d{1,2})?)/gi,       // Rs 999 or Rs. 999
      /৳\s*([\d,]+(?:\.\d{1,2})?)/g,            // BDT: ৳999
      /BDT\s*([\d,]+(?:\.\d{1,2})?)/gi,         // BDT 999
      /Tk\.?\s*([\d,]+(?:\.\d{1,2})?)/gi,       // Tk 999
      /PKR\s*([\d,]+(?:\.\d{1,2})?)/gi,         // PKR 999
      /¥\s*([\d,]+)/g,                           // JPY/CNY: ¥9999
      /CN¥\s*([\d,]+(?:\.\d{1,2})?)/g,          // CNY: CN¥99.99
      /JP¥\s*([\d,]+)/g,                         // JPY: JP¥9999
      /₩\s*([\d,]+)/g,                           // KRW: ₩9999
      /KRW\s*([\d,]+)/gi,                        // KRW 9999
      /AED\s*([\d,]+(?:\.\d{1,2})?)/gi,         // AED 99.99
      /SAR\s*([\d,]+(?:\.\d{1,2})?)/gi,         // SAR 99.99
      /₽\s*([\d,]+(?:\.\d{1,2})?)/g,            // RUB: ₽999
      /RUB\s*([\d,]+(?:\.\d{1,2})?)/gi,         // RUB 999
      /R\$\s*([\d,]+(?:\.\d{1,2})?)/g,          // BRL: R$99.99
      /MXN\s*([\d,]+(?:\.\d{1,2})?)/gi,         // MXN 999
      /SGD\s*([\d,]+(?:\.\d{1,2})?)/gi,         // SGD 99.99
      /S\$\s*([\d,]+(?:\.\d{1,2})?)/g,          // SGD: S$99.99
      /HK\$\s*([\d,]+(?:\.\d{1,2})?)/g,         // HKD: HK$99.99
      /NT\$\s*([\d,]+(?:\.\d{1,2})?)/g,         // TWD: NT$99.99
      /RM\s*([\d,]+(?:\.\d{1,2})?)/gi,          // MYR: RM99.99
      /₱\s*([\d,]+(?:\.\d{1,2})?)/g,            // PHP: ₱999
      /฿\s*([\d,]+(?:\.\d{1,2})?)/g,            // THB: ฿999
      /₫\s*([\d,]+)/g,                           // VND: ₫999,999
      /zł\s*([\d,]+(?:\.\d{1,2})?)/gi,          // PLN: zł99.99
      /CHF\s*([\d,]+(?:\.\d{1,2})?)/gi,         // CHF 99.99
      /SEK\s*([\d,]+(?:\.\d{1,2})?)/gi,         // SEK 999
      /NOK\s*([\d,]+(?:\.\d{1,2})?)/gi,         // NOK 999
      /DKK\s*([\d,]+(?:\.\d{1,2})?)/gi,         // DKK 999
      /kr\s*([\d,]+(?:\.\d{1,2})?)/gi,          // Scandinavian: kr 999
      /R\s*([\d,]+(?:\.\d{1,2})?)/g,            // ZAR: R 999
      /₦\s*([\d,]+(?:\.\d{1,2})?)/g,            // NGN: ₦999
      /KES\s*([\d,]+(?:\.\d{1,2})?)/gi,         // KES 999
      /EGP\s*([\d,]+(?:\.\d{1,2})?)/gi,         // EGP 999
    ];
    
    // Price element selectors (comprehensive)
    const priceSelectors = [
      '[data-testid*="price"]',
      '[data-price]',
      '[class*="price"]',
      '[class*="Price"]',
      '[class*="cost"]',
      '[class*="amount"]',
      '[itemprop="price"]',
      '[itemprop="offers"] [itemprop="price"]',
      '.product-price',
      '.sale-price',
      '.current-price',
      '.offer-price',
      '.special-price',
      '.regular-price',
      '#price',
      '#product-price',
      '.price',
      'span[class*="price"]',
      'div[class*="price"]',
      'p[class*="price"]',
      '[class*="ProductPrice"]',
      '[class*="product-price"]',
      '[class*="money"]',
      '[class*="Money"]'
    ];
    
    // Get text from price elements
    const priceTexts = new Set();
    
    for (const selector of priceSelectors) {
      document.querySelectorAll(selector).forEach(el => {
        const text = el.textContent.trim();
        if (text.length < 50) priceTexts.add(text);
      });
    }
    
    // Also check OG meta
    const ogPrice = document.querySelector('meta[property="og:price:amount"]')?.content;
    if (ogPrice) priceTexts.add(ogPrice);
    
    // Check schema.org price
    const schemaPrice = document.querySelector('[itemprop="price"]')?.content;
    if (schemaPrice) priceTexts.add(schemaPrice);
    
    // Extract numbers from price texts
    priceTexts.forEach(text => {
      for (const pattern of currencyPatterns) {
        pattern.lastIndex = 0;
        let match;
        while ((match = pattern.exec(text)) !== null) {
          const priceStr = match[1].replace(/,/g, '').replace(/\s/g, '');
          const price = parseFloat(priceStr);
          if (price > 0 && price < 10000000) {
            prices.push(price);
          }
        }
      }
      
      // Fallback: just extract numbers that look like prices
      const numMatch = text.match(/([\d,]+(?:\.\d{1,2})?)/);
      if (numMatch) {
        const price = parseFloat(numMatch[1].replace(/,/g, ''));
        if (price > 0 && price < 10000000 && !prices.includes(price)) {
          prices.push(price);
        }
      }
    });
    
    // Sort prices and return unique values
    const uniquePrices = [...new Set(prices)].sort((a, b) => a - b);
    
    // Filter out very small prices (likely ratings/quantities)
    return uniquePrices.filter(p => p >= 0.5);
  }
  
  // Extract main product image
  function extractMainImage() {
    // OG image
    const ogImage = document.querySelector('meta[property="og:image"]')?.content;
    if (ogImage) return ogImage;
    
    // Product image selectors
    const imageSelectors = [
      '[data-testid*="product"] img',
      '[data-testid*="image"] img',
      '[class*="product-image"] img',
      '[class*="productImage"] img',
      '[class*="ProductImage"] img',
      '[class*="gallery"] img',
      '[class*="Gallery"] img',
      '[class*="main-image"] img',
      '[class*="mainImage"] img',
      '[itemprop="image"]',
      '.product-image img',
      '#product-image img',
      '.gallery-image img',
      '.product-gallery img',
      'img[class*="product"]',
      'img[class*="main"]',
      'img[class*="hero"]',
      '[class*="zoom"] img',
      '[class*="carousel"] img:first-child',
      '[class*="slider"] img:first-child'
    ];
    
    for (const selector of imageSelectors) {
      const img = document.querySelector(selector);
      if (img && img.src && !img.src.includes('placeholder') && !img.src.includes('loading')) {
        return img.src;
      }
    }
    
    // Find largest image on page (likely the product image)
    const images = Array.from(document.querySelectorAll('img'));
    let largestImg = null;
    let maxSize = 0;
    
    images.forEach(img => {
      const size = (img.naturalWidth || img.width) * (img.naturalHeight || img.height);
      const src = img.src || '';
      const isValid = src && 
        !src.includes('logo') && 
        !src.includes('icon') && 
        !src.includes('avatar') &&
        !src.includes('pixel') &&
        !src.includes('tracking') &&
        !src.includes('1x1');
      
      if (size > maxSize && isValid) {
        maxSize = size;
        largestImg = img;
      }
    });
    
    return largestImg?.src || null;
  }
  
  // Extract store name from URL
  function extractStoreName() {
    const hostname = window.location.hostname;
    
    // Remove common prefixes and suffixes
    let store = hostname
      .replace(/^www\./, '')
      .replace(/^shop\./, '')
      .replace(/^store\./, '')
      .replace(/^m\./, '')
      .replace(/\.com.*$/, '')
      .replace(/\.co\..*$/, '')
      .replace(/\.org$/, '')
      .replace(/\.net$/, '')
      .replace(/\.io$/, '');
    
    // Capitalize first letter
    return store.charAt(0).toUpperCase() + store.slice(1);
  }
  
  // AI category detection from title
  function detectCategory(title) {
    const titleLower = title.toLowerCase();
    
    const categories = {
      'Electronics': ['phone', 'smartphone', 'iphone', 'samsung', 'xiaomi', 'oneplus', 'pixel', 'galaxy', 'laptop', 'macbook', 'chromebook', 'notebook', 'tablet', 'ipad', 'computer', 'pc', 'desktop', 'monitor', 'display', 'tv', 'television', 'oled', 'qled', 'headphone', 'earphone', 'airpod', 'earbud', 'buds', 'speaker', 'soundbar', 'camera', 'dslr', 'mirrorless', 'gopro', 'drone', 'watch', 'smartwatch', 'fitbit', 'garmin', 'apple watch', 'console', 'playstation', 'ps5', 'ps4', 'xbox', 'nintendo', 'switch', 'gpu', 'graphics card', 'rtx', 'processor', 'cpu', 'intel', 'amd', 'ryzen', 'ram', 'memory', 'ssd', 'hdd', 'storage', 'keyboard', 'mouse', 'webcam', 'printer', 'scanner', 'router', 'modem', 'wifi', 'bluetooth', 'charger', 'power bank', 'cable', 'adapter'],
      'Fashion': ['shirt', 'tshirt', 't-shirt', 'polo', 'blouse', 'top', 'dress', 'gown', 'skirt', 'shoe', 'sneaker', 'boot', 'heel', 'sandal', 'slipper', 'jacket', 'coat', 'hoodie', 'sweater', 'cardigan', 'pants', 'jeans', 'trousers', 'shorts', 'legging', 'clothing', 'apparel', 'wear', 'outfit', 'bag', 'handbag', 'purse', 'backpack', 'wallet', 'clutch', 'belt', 'scarf', 'hat', 'cap', 'beanie', 'sunglasses', 'glasses', 'watch', 'jewelry', 'necklace', 'ring', 'bracelet', 'earring', 'pendant', 'chain'],
      'Home & Kitchen': ['furniture', 'sofa', 'couch', 'chair', 'table', 'desk', 'bed', 'mattress', 'pillow', 'blanket', 'sheet', 'curtain', 'rug', 'carpet', 'lamp', 'light', 'chandelier', 'kitchen', 'cookware', 'pot', 'pan', 'knife', 'utensil', 'blender', 'mixer', 'juicer', 'oven', 'microwave', 'toaster', 'kettle', 'coffee maker', 'refrigerator', 'fridge', 'freezer', 'dishwasher', 'washing machine', 'dryer', 'iron', 'vacuum', 'cleaner', 'mop', 'broom', 'air conditioner', 'ac', 'fan', 'heater', 'humidifier', 'purifier', 'storage', 'organizer', 'shelf', 'cabinet', 'drawer'],
      'Sports & Fitness': ['fitness', 'gym', 'workout', 'exercise', 'sport', 'athletic', 'running', 'jogging', 'training', 'yoga', 'mat', 'bike', 'bicycle', 'cycle', 'cycling', 'treadmill', 'elliptical', 'dumbbell', 'barbell', 'weight', 'kettlebell', 'resistance', 'band', 'protein', 'supplement', 'creatine', 'football', 'soccer', 'basketball', 'baseball', 'tennis', 'badminton', 'cricket', 'golf', 'swimming', 'hiking', 'camping', 'fishing', 'hunting', 'outdoor', 'adventure', 'climbing', 'skateboard', 'scooter'],
      'Beauty & Health': ['makeup', 'cosmetic', 'lipstick', 'mascara', 'foundation', 'concealer', 'eyeshadow', 'blush', 'bronzer', 'skincare', 'moisturizer', 'serum', 'cleanser', 'toner', 'sunscreen', 'cream', 'lotion', 'beauty', 'perfume', 'fragrance', 'cologne', 'deodorant', 'shampoo', 'conditioner', 'hair', 'treatment', 'mask', 'face', 'body', 'nail', 'polish', 'vitamin', 'supplement', 'medicine', 'health', 'wellness', 'organic', 'natural'],
      'Books & Media': ['book', 'novel', 'fiction', 'textbook', 'ebook', 'kindle', 'audiobook', 'magazine', 'newspaper', 'comic', 'manga', 'graphic novel', 'dvd', 'blu-ray', 'cd', 'vinyl', 'record', 'music', 'album', 'movie', 'film', 'documentary', 'series'],
      'Toys & Games': ['toy', 'game', 'board game', 'card game', 'puzzle', 'lego', 'building', 'block', 'action figure', 'doll', 'barbie', 'stuffed', 'plush', 'remote control', 'rc', 'car', 'robot', 'drone', 'nerf', 'gun', 'kids', 'children', 'baby', 'infant', 'toddler', 'educational'],
      'Automotive': ['car', 'auto', 'vehicle', 'motorcycle', 'motorbike', 'bike', 'scooter', 'truck', 'suv', 'tire', 'wheel', 'rim', 'engine', 'motor', 'oil', 'filter', 'battery', 'brake', 'headlight', 'bulb', 'gps', 'navigation', 'dash cam', 'car seat', 'cover', 'mat', 'accessory'],
      'Garden & Outdoor': ['garden', 'plant', 'flower', 'seed', 'pot', 'planter', 'soil', 'fertilizer', 'tool', 'shovel', 'rake', 'hose', 'sprinkler', 'lawn', 'mower', 'trimmer', 'chainsaw', 'grill', 'bbq', 'barbecue', 'patio', 'deck', 'umbrella', 'furniture', 'tent', 'camping', 'outdoor', 'gazebo', 'pergola'],
      'Pet Supplies': ['pet', 'dog', 'puppy', 'cat', 'kitten', 'bird', 'fish', 'aquarium', 'tank', 'hamster', 'rabbit', 'reptile', 'food', 'treat', 'snack', 'toy', 'collar', 'leash', 'harness', 'cage', 'crate', 'bed', 'bowl', 'feeder', 'litter', 'grooming', 'shampoo'],
      'Baby & Kids': ['baby', 'infant', 'newborn', 'toddler', 'child', 'kid', 'stroller', 'car seat', 'crib', 'bassinet', 'diaper', 'formula', 'bottle', 'pacifier', 'toy', 'clothing', 'onesie', 'bib', 'blanket', 'monitor', 'safety', 'gate'],
      'Office & School': ['office', 'desk', 'chair', 'pen', 'pencil', 'marker', 'notebook', 'paper', 'folder', 'binder', 'stapler', 'tape', 'calculator', 'printer', 'ink', 'toner', 'whiteboard', 'calendar', 'planner', 'backpack', 'school', 'supplies', 'stationery']
    };
    
    for (const [category, keywords] of Object.entries(categories)) {
      if (keywords.some(kw => titleLower.includes(kw))) {
        return category;
      }
    }
    
    return 'General';
  }
  
  // Site-specific extractors for best accuracy on known sites
  function extractAmazon() {
    const title = document.querySelector('#productTitle')?.textContent?.trim();
    const priceWhole = document.querySelector('.a-price-whole')?.textContent?.replace(/[^0-9]/g, '');
    const priceFraction = document.querySelector('.a-price-fraction')?.textContent || '00';
    const currentPrice = priceWhole ? parseFloat(`${priceWhole}.${priceFraction}`) : null;
    
    const originalPriceEl = document.querySelector('.basisPrice .a-offscreen, .a-text-price .a-offscreen');
    const originalPrice = originalPriceEl ? parseFloat(originalPriceEl.textContent.replace(/[^0-9.]/g, '')) : null;
    
    const image = document.querySelector('#landingImage, #imgBlkFront')?.src;
    
    if (!title || !currentPrice) return null;
    
    return {
      title, currentPrice,
      originalPrice: originalPrice || currentPrice * 1.2,
      discount: originalPrice ? Math.round((1 - currentPrice / originalPrice) * 100) : 0,
      image, url: window.location.href, store: 'Amazon',
      category: detectCategory(title), extractionMethod: 'amazon'
    };
  }
  
  function extractEbay() {
    const title = document.querySelector('.x-item-title__mainTitle span, h1.it-ttl')?.textContent?.trim();
    const priceEl = document.querySelector('.x-price-primary span, #prcIsum');
    const currentPrice = priceEl ? parseFloat(priceEl.textContent.replace(/[^0-9.]/g, '')) : null;
    const image = document.querySelector('.ux-image-carousel-item img, #icImg')?.src;
    
    if (!title || !currentPrice) return null;
    
    return {
      title, currentPrice, originalPrice: currentPrice * 1.15, discount: 0,
      image, url: window.location.href, store: 'eBay',
      category: detectCategory(title), extractionMethod: 'ebay'
    };
  }
  
  function extractAliExpress() {
    const title = document.querySelector('.product-title-text, h1')?.textContent?.trim();
    const priceEl = document.querySelector('.product-price-value, .uniform-banner-box-price');
    const currentPrice = priceEl ? parseFloat(priceEl.textContent.replace(/[^0-9.]/g, '')) : null;
    const image = document.querySelector('.magnifier-image img, .product-image img')?.src;
    
    if (!title || !currentPrice) return null;
    
    return {
      title, currentPrice, originalPrice: currentPrice * 1.3, discount: 0,
      image, url: window.location.href, store: 'AliExpress',
      category: detectCategory(title), extractionMethod: 'aliexpress'
    };
  }
  
  function extractDaraz() {
    const title = document.querySelector('.pdp-product-title, h1.pdp-mod-product-badge-title')?.textContent?.trim();
    const priceEl = document.querySelector('.pdp-price, .pdp-product-price span');
    const currentPrice = priceEl ? parseFloat(priceEl.textContent.replace(/[^0-9.]/g, '')) : null;
    const discountEl = document.querySelector('.pdp-product-price__discount, .sale-percent');
    const discount = discountEl ? parseInt(discountEl.textContent.replace(/[^0-9]/g, '')) : 0;
    const image = document.querySelector('.pdp-mod-common-image img, .gallery-preview-panel img')?.src;
    
    if (!title || !currentPrice) return null;
    
    return {
      title, currentPrice, originalPrice: currentPrice * (1 + discount / 100), discount,
      image, url: window.location.href, store: 'Daraz',
      category: detectCategory(title), extractionMethod: 'daraz'
    };
  }
  
  function extractWalmart() {
    const title = document.querySelector('[data-automation="product-title"], h1')?.textContent?.trim();
    const priceEl = document.querySelector('[data-automation="buybox-price"], .price-characteristic');
    const currentPrice = priceEl ? parseFloat(priceEl.textContent.replace(/[^0-9.]/g, '')) : null;
    const image = document.querySelector('[data-automation="image-viewer"] img')?.src;
    
    if (!title || !currentPrice) return null;
    
    return {
      title, currentPrice, originalPrice: currentPrice * 1.15, discount: 0,
      image, url: window.location.href, store: 'Walmart',
      category: detectCategory(title), extractionMethod: 'walmart'
    };
  }
  
  function extractBestBuy() {
    const title = document.querySelector('.sku-title h1, .heading-5')?.textContent?.trim();
    const priceEl = document.querySelector('.priceView-customer-price span');
    const currentPrice = priceEl ? parseFloat(priceEl.textContent.replace(/[^0-9.]/g, '')) : null;
    const image = document.querySelector('.primary-image img')?.src;
    
    if (!title || !currentPrice) return null;
    
    return {
      title, currentPrice, originalPrice: currentPrice * 1.1, discount: 0,
      image, url: window.location.href, store: 'Best Buy',
      category: detectCategory(title), extractionMethod: 'bestbuy'
    };
  }
  
  function extractTarget() {
    const title = document.querySelector('[data-test="product-title"], h1')?.textContent?.trim();
    const priceEl = document.querySelector('[data-test="product-price"]');
    const currentPrice = priceEl ? parseFloat(priceEl.textContent.replace(/[^0-9.]/g, '')) : null;
    const image = document.querySelector('[data-test="product-image"] img')?.src;
    
    if (!title || !currentPrice) return null;
    
    return {
      title, currentPrice, originalPrice: currentPrice * 1.12, discount: 0,
      image, url: window.location.href, store: 'Target',
      category: detectCategory(title), extractionMethod: 'target'
    };
  }
  
  function extractFlipkart() {
    const title = document.querySelector('.B_NuCI, ._35KyD6')?.textContent?.trim();
    const priceEl = document.querySelector('._30jeq3, ._1BXKZ9');
    const currentPrice = priceEl ? parseFloat(priceEl.textContent.replace(/[^0-9.]/g, '')) : null;
    const discountEl = document.querySelector('._3Ay6Sb, ._3n4rGs');
    const discount = discountEl ? parseInt(discountEl.textContent.replace(/[^0-9]/g, '')) : 0;
    const image = document.querySelector('._396cs4, ._2r_T1I img')?.src;
    
    if (!title || !currentPrice) return null;
    
    return {
      title, currentPrice, originalPrice: currentPrice * (1 + discount / 100), discount,
      image, url: window.location.href, store: 'Flipkart',
      category: detectCategory(title), extractionMethod: 'flipkart'
    };
  }
  
  function extractNewegg() {
    const title = document.querySelector('.product-title, h1.page-title-text')?.textContent?.trim();
    const priceEl = document.querySelector('.price-current, .price');
    const currentPrice = priceEl ? parseFloat(priceEl.textContent.replace(/[^0-9.]/g, '')) : null;
    const image = document.querySelector('.product-view-gallery-main img')?.src;
    
    if (!title || !currentPrice) return null;
    
    return {
      title, currentPrice, originalPrice: currentPrice * 1.15, discount: 0,
      image, url: window.location.href, store: 'Newegg',
      category: detectCategory(title), extractionMethod: 'newegg'
    };
  }
  
  function extractShopify() {
    const title = document.querySelector('.product-title, .product__title, h1')?.textContent?.trim();
    const priceEl = document.querySelector('.price, .product__price, [class*="price"]');
    const currentPrice = priceEl ? parseFloat(priceEl.textContent.replace(/[^0-9.]/g, '')) : null;
    const image = document.querySelector('.product-image img, .product__media img')?.src;
    
    if (!title || !currentPrice) return null;
    
    return {
      title, currentPrice, originalPrice: currentPrice * 1.15, discount: 0,
      image, url: window.location.href, store: extractStoreName(),
      category: detectCategory(title), extractionMethod: 'shopify'
    };
  }
  
  function extractWooCommerce() {
    const title = document.querySelector('.product_title, h1.entry-title')?.textContent?.trim();
    const priceEl = document.querySelector('.woocommerce-Price-amount, .price ins');
    const currentPrice = priceEl ? parseFloat(priceEl.textContent.replace(/[^0-9.]/g, '')) : null;
    const image = document.querySelector('.woocommerce-product-gallery img, .wp-post-image')?.src;
    
    if (!title || !currentPrice) return null;
    
    return {
      title, currentPrice, originalPrice: currentPrice * 1.15, discount: 0,
      image, url: window.location.href, store: extractStoreName(),
      category: detectCategory(title), extractionMethod: 'woocommerce'
    };
  }
  
  // Show floating PriceRadar badge on product pages
  function showBadge() {
    // Check if looks like a product page
    const info = extractProductInfo();
    if (!info) return;
    
    // Remove existing badge
    const existing = document.getElementById('priceradar-badge');
    if (existing) existing.remove();
    
    const badge = document.createElement('div');
    badge.id = 'priceradar-badge';
    badge.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8"/>
        <path d="M21 21l-4.35-4.35"/>
      </svg>
      <span>Analyze Price - ${info.store}</span>
      <span class="dismiss" onclick="event.stopPropagation(); this.parentElement.remove();">×</span>
    `;
    
    badge.addEventListener('click', () => badge.remove());
    document.body.appendChild(badge);
    
    // Auto-hide after 8 seconds
    setTimeout(() => {
      if (badge.parentElement) {
        badge.style.transition = 'opacity 0.3s';
        badge.style.opacity = '0';
        setTimeout(() => badge.remove(), 300);
      }
    }, 8000);
  }
  
  // Initialize on page load
  if (document.readyState === 'complete') {
    setTimeout(showBadge, 2000);
  } else {
    window.addEventListener('load', () => setTimeout(showBadge, 2000));
  }
  
})();
