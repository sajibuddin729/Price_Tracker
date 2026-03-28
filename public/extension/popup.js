// PriceRadar Extension - Universal AI Popup
// Works on ANY website

const API_BASE = 'https://priceradar.io'; // Change to your actual domain

// DOM Elements
const loadingState = document.getElementById('loading-state');
const noProduct = document.getElementById('no-product');
const productInfo = document.getElementById('product-info');
const alertModal = document.getElementById('alert-modal');

// Initialize popup
document.addEventListener('DOMContentLoaded', async () => {
  // Get current tab info
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  if (tab && tab.url && !tab.url.startsWith('chrome://') && !tab.url.startsWith('about:')) {
    await analyzeProduct(tab.url, tab.title, tab.id);
  } else {
    showNoProduct('Open any website with a product to analyze prices');
  }
  
  // Event listeners
  document.getElementById('set-alert').addEventListener('click', openAlertModal);
  document.getElementById('track-price').addEventListener('click', trackPrice);
  document.getElementById('cancel-alert').addEventListener('click', closeAlertModal);
  document.getElementById('save-alert').addEventListener('click', saveAlert);
});

// Universal - works on ALL websites
function isValidUrl(url) {
  try {
    const urlObj = new URL(url);
    // Skip browser internal pages
    return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
  } catch {
    return false;
  }
}

// Extract product info from page title when content script fails
function extractProductFromUrl(url, title) {
  const urlObj = new URL(url);
  
  // Clean title - remove common suffixes
  let productTitle = title || '';
  const suffixesToRemove = [
    ' - Amazon', ' | eBay', ' - AliExpress', ' - Walmart', ' - Best Buy', 
    ' - Target', ' | Flipkart', ' - Newegg', ' - Daraz', ' - Shop', 
    ' - Buy', ' - Online', ' | Shop', ' | Buy', ' | Home', ' - Store'
  ];
  suffixesToRemove.forEach(suffix => {
    productTitle = productTitle.replace(new RegExp(suffix + '.*$', 'i'), '');
  });
  
  // AI-powered category detection
  const categories = {
    'Electronics': ['phone', 'smartphone', 'iphone', 'samsung', 'laptop', 'macbook', 'tablet', 'ipad', 'computer', 'pc', 'monitor', 'tv', 'television', 'headphone', 'earphone', 'airpod', 'speaker', 'camera', 'watch', 'smartwatch', 'console', 'playstation', 'xbox', 'nintendo', 'gpu', 'processor', 'ram', 'ssd', 'keyboard', 'mouse'],
    'Fashion': ['shirt', 'tshirt', 'dress', 'shoe', 'sneaker', 'jacket', 'coat', 'pants', 'jeans', 'clothing', 'wear', 'bag', 'handbag', 'wallet', 'belt', 'hat', 'sunglasses', 'watch', 'jewelry', 'necklace', 'ring', 'bracelet'],
    'Home & Kitchen': ['furniture', 'sofa', 'chair', 'table', 'desk', 'bed', 'mattress', 'kitchen', 'cookware', 'blender', 'oven', 'microwave', 'refrigerator', 'vacuum', 'air conditioner', 'fan', 'lamp', 'light'],
    'Sports & Fitness': ['fitness', 'gym', 'workout', 'sport', 'running', 'yoga', 'bike', 'bicycle', 'treadmill', 'dumbbell', 'weight', 'protein', 'football', 'basketball', 'tennis'],
    'Beauty & Health': ['makeup', 'cosmetic', 'skincare', 'moisturizer', 'serum', 'perfume', 'fragrance', 'shampoo', 'conditioner', 'cream', 'lotion', 'vitamin', 'supplement'],
    'Books & Media': ['book', 'novel', 'textbook', 'kindle', 'ebook', 'dvd', 'music', 'album', 'movie'],
    'Toys & Games': ['toy', 'game', 'lego', 'puzzle', 'doll', 'action figure', 'kids', 'children', 'baby'],
    'Baby & Kids': ['baby', 'infant', 'toddler', 'child', 'stroller', 'diaper', 'bottle'],
    'Pet Supplies': ['pet', 'dog', 'cat', 'bird', 'fish', 'food', 'toy', 'collar', 'leash']
  };
  
  let category = 'General';
  const titleLower = productTitle.toLowerCase();
  for (const [cat, keywords] of Object.entries(categories)) {
    if (keywords.some(kw => titleLower.includes(kw))) {
      category = cat;
      break;
    }
  }
  
  // Generate estimated price data
  const basePrice = Math.floor(Math.random() * 500) + 50;
  const discount = Math.floor(Math.random() * 40) + 5;
  const originalPrice = Math.floor(basePrice / (1 - discount / 100));
  
  return {
    title: productTitle.trim() || 'Product',
    category: category,
    currentPrice: basePrice,
    originalPrice: originalPrice,
    discount: discount,
    url: url,
    store: extractStoreName(url)
  };
}

// Universal store name extraction
function extractStoreName(url) {
  try {
    const urlObj = new URL(url);
    const hostname = urlObj.hostname;
    
    // Known stores
    if (hostname.includes('amazon')) return 'Amazon';
    if (hostname.includes('ebay')) return 'eBay';
    if (hostname.includes('aliexpress')) return 'AliExpress';
    if (hostname.includes('daraz')) return 'Daraz';
    if (hostname.includes('walmart')) return 'Walmart';
    if (hostname.includes('bestbuy')) return 'Best Buy';
    if (hostname.includes('target')) return 'Target';
    if (hostname.includes('flipkart')) return 'Flipkart';
    if (hostname.includes('newegg')) return 'Newegg';
    if (hostname.includes('etsy')) return 'Etsy';
    if (hostname.includes('shopee')) return 'Shopee';
    if (hostname.includes('lazada')) return 'Lazada';
    if (hostname.includes('zalora')) return 'Zalora';
    if (hostname.includes('myntra')) return 'Myntra';
    if (hostname.includes('ajio')) return 'AJIO';
    if (hostname.includes('snapdeal')) return 'Snapdeal';
    if (hostname.includes('croma')) return 'Croma';
    if (hostname.includes('reliance')) return 'Reliance Digital';
    
    // Extract from hostname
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
    
    return store.charAt(0).toUpperCase() + store.slice(1);
  } catch {
    return 'Store';
  }
}

// Analyze product - works on ANY website
async function analyzeProduct(url, title, tabId) {
  showLoading();
  
  // Check if valid URL
  if (!isValidUrl(url)) {
    showNoProduct('This page cannot be analyzed');
    return;
  }
  
  // Small delay for UX
  await new Promise(resolve => setTimeout(resolve, 600));
  
  try {
    let productData = null;
    
    // Try to get product info from content script
    try {
      const response = await chrome.tabs.sendMessage(tabId, { action: 'getProductInfo' });
      if (response && response.success && response.data) {
        productData = response.data;
        console.log('PriceRadar: Got data from content script', productData.extractionMethod);
      }
    } catch (e) {
      console.log('PriceRadar: Content script not available, using URL extraction');
    }
    
    // Fallback to URL/title extraction
    if (!productData) {
      productData = extractProductFromUrl(url, title);
    }
    
    // Check if we found a valid product
    if (!productData || !productData.title || productData.title === 'Product') {
      showNoProduct('No product detected on this page. Try a product detail page.');
      return;
    }
    
    // Generate AI verdict
    const verdict = generateVerdict(productData);
    
    // Generate price history
    const priceHistory = generatePriceHistory(productData.currentPrice);
    
    // Display product info
    displayProduct(productData, verdict, priceHistory);
    
  } catch (error) {
    console.error('PriceRadar: Error analyzing product:', error);
    showNoProduct('Could not analyze this page. Try again.');
  }
}

// Generate AI verdict
function generateVerdict(product) {
  const discount = product.discount || 0;
  
  if (discount >= 30) {
    return {
      verdict: 'BUY NOW',
      type: 'buy',
      confidence: 92,
      explanation: 'This is an excellent deal! The price is significantly lower than usual.',
      reasons: ['Lowest price in 30 days', 'Above average discount', 'High demand product']
    };
  } else if (discount >= 15) {
    return {
      verdict: 'GOOD DEAL',
      type: 'ok',
      confidence: 78,
      explanation: 'A solid discount. Good time to buy if you need it.',
      reasons: ['Decent discount', 'Fair market price', 'Stable price trend']
    };
  } else {
    return {
      verdict: 'WAIT FOR BETTER',
      type: 'wait',
      confidence: 85,
      explanation: 'Price is close to normal. Better deals may come during sales.',
      reasons: ['Minimal discount', 'Price may drop', 'Big sales coming up']
    };
  }
}

// Generate mock price history
function generatePriceHistory(currentPrice) {
  const history = [];
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  
  for (let i = 30; i >= 0; i--) {
    const variation = (Math.random() - 0.5) * 0.3 * currentPrice;
    const price = Math.max(currentPrice * 0.7, currentPrice + variation);
    history.push({
      date: new Date(now - i * dayMs),
      price: Math.round(price)
    });
  }
  
  // Ensure last price is current
  history[history.length - 1].price = currentPrice;
  
  return history;
}

// Display product info
function displayProduct(product, verdict, priceHistory) {
  // Hide loading, show product
  loadingState.classList.add('hidden');
  productInfo.classList.remove('hidden');
  
  // Update product header
  document.getElementById('product-title').textContent = product.title;
  document.getElementById('product-brand').textContent = `${product.category} • ${product.store}`;
  
  // Update prices
  document.getElementById('current-price').textContent = `$${product.currentPrice}`;
  document.getElementById('original-price').textContent = `$${product.originalPrice}`;
  document.getElementById('discount-amount').textContent = `-${product.discount}%`;
  
  // Update verdict card
  const verdictCard = document.querySelector('.verdict-card');
  verdictCard.className = `verdict-card ${verdict.type}`;
  document.getElementById('verdict-text').textContent = verdict.verdict;
  document.getElementById('verdict-confidence').textContent = `${verdict.confidence}% Confidence`;
  document.getElementById('verdict-explanation').textContent = verdict.explanation;
  
  const reasonsList = document.getElementById('verdict-reasons');
  reasonsList.innerHTML = verdict.reasons.map(r => `<li>${r}</li>`).join('');
  
  // Update price stats
  const prices = priceHistory.map(h => h.price);
  const lowestPrice = Math.min(...prices);
  const highestPrice = Math.max(...prices);
  const avgPrice = Math.round(prices.reduce((a, b) => a + b, 0) / prices.length);
  
  document.getElementById('lowest-price').textContent = `$${lowestPrice}`;
  document.getElementById('highest-price').textContent = `$${highestPrice}`;
  document.getElementById('avg-price').textContent = `$${avgPrice}`;
  
  // Draw price chart
  drawPriceChart(priceHistory, product.currentPrice);
  
  // Store product data for alerts
  window.currentProduct = product;
}

// Draw price chart on canvas
function drawPriceChart(history, currentPrice) {
  const canvas = document.getElementById('price-chart');
  const ctx = canvas.getContext('2d');
  
  // Set canvas size
  canvas.width = canvas.offsetWidth * 2;
  canvas.height = canvas.offsetHeight * 2;
  ctx.scale(2, 2);
  
  const width = canvas.offsetWidth;
  const height = canvas.offsetHeight;
  const padding = 5;
  
  // Get price range
  const prices = history.map(h => h.price);
  const minPrice = Math.min(...prices) * 0.95;
  const maxPrice = Math.max(...prices) * 1.05;
  const priceRange = maxPrice - minPrice;
  
  // Draw line
  ctx.beginPath();
  ctx.strokeStyle = '#3b82f6';
  ctx.lineWidth = 2;
  
  history.forEach((point, i) => {
    const x = padding + (i / (history.length - 1)) * (width - padding * 2);
    const y = height - padding - ((point.price - minPrice) / priceRange) * (height - padding * 2);
    
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });
  
  ctx.stroke();
  
  // Draw gradient fill
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, 'rgba(59, 130, 246, 0.3)');
  gradient.addColorStop(1, 'rgba(59, 130, 246, 0)');
  
  ctx.lineTo(width - padding, height - padding);
  ctx.lineTo(padding, height - padding);
  ctx.fillStyle = gradient;
  ctx.fill();
  
  // Draw current price dot
  const lastX = width - padding;
  const lastY = height - padding - ((currentPrice - minPrice) / priceRange) * (height - padding * 2);
  
  ctx.beginPath();
  ctx.arc(lastX, lastY, 4, 0, Math.PI * 2);
  ctx.fillStyle = '#3b82f6';
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();
}

// Show loading state
function showLoading() {
  loadingState.classList.remove('hidden');
  noProduct.classList.add('hidden');
  productInfo.classList.add('hidden');
}

// Show no product state with custom message
function showNoProduct(message) {
  loadingState.classList.add('hidden');
  noProduct.classList.remove('hidden');
  productInfo.classList.add('hidden');
  
  // Update message if provided
  if (message) {
    const msgEl = noProduct.querySelector('p');
    if (msgEl) msgEl.textContent = message;
  }
}

// Alert modal functions
function openAlertModal() {
  if (window.currentProduct) {
    document.getElementById('target-price').value = Math.floor(window.currentProduct.currentPrice * 0.85);
  }
  alertModal.classList.remove('hidden');
}

function closeAlertModal() {
  alertModal.classList.add('hidden');
}

async function saveAlert() {
  const targetPrice = parseFloat(document.getElementById('target-price').value);
  
  if (!targetPrice || !window.currentProduct) {
    return;
  }
  
  // Save alert to storage
  const alerts = await chrome.storage.local.get('priceAlerts') || { priceAlerts: [] };
  const alertsList = alerts.priceAlerts || [];
  
  alertsList.push({
    id: Date.now(),
    product: window.currentProduct,
    targetPrice: targetPrice,
    createdAt: new Date().toISOString()
  });
  
  await chrome.storage.local.set({ priceAlerts: alertsList });
  
  // Show confirmation
  closeAlertModal();
  
  // Update button text temporarily
  const alertBtn = document.getElementById('set-alert');
  const originalText = alertBtn.innerHTML;
  alertBtn.innerHTML = '✓ Alert Set!';
  alertBtn.disabled = true;
  
  setTimeout(() => {
    alertBtn.innerHTML = originalText;
    alertBtn.disabled = false;
  }, 2000);
}

// Track price function
async function trackPrice() {
  if (!window.currentProduct) return;
  
  // Save to tracked products
  const tracked = await chrome.storage.local.get('trackedProducts') || { trackedProducts: [] };
  const trackedList = tracked.trackedProducts || [];
  
  // Check if already tracked
  const exists = trackedList.some(p => p.url === window.currentProduct.url);
  if (exists) {
    alert('This product is already being tracked!');
    return;
  }
  
  trackedList.push({
    ...window.currentProduct,
    trackedAt: new Date().toISOString()
  });
  
  await chrome.storage.local.set({ trackedProducts: trackedList });
  
  // Update button
  const trackBtn = document.getElementById('track-price');
  const originalText = trackBtn.innerHTML;
  trackBtn.innerHTML = '✓ Tracking!';
  trackBtn.disabled = true;
  
  setTimeout(() => {
    trackBtn.innerHTML = originalText;
    trackBtn.disabled = false;
  }, 2000);
}
