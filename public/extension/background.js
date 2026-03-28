// PriceRadar Extension - Background Service Worker
// Handles price checking, notifications, and background tasks

const API_BASE = 'https://priceradar.io';
const CHECK_INTERVAL = 6 * 60 * 60 * 1000; // Check prices every 6 hours

// Initialize extension
chrome.runtime.onInstalled.addListener((details) => {
  console.log('PriceRadar Extension installed/updated');
  
  if (details.reason === 'install') {
    // First time installation
    chrome.storage.local.set({
      priceAlerts: [],
      trackedProducts: [],
      settings: {
        notificationsEnabled: true,
        checkInterval: 6 // hours
      },
      lastChecked: null
    });
    
    // Show welcome notification
    chrome.notifications.create('welcome', {
      type: 'basic',
      iconUrl: 'icons/icon128.png',
      title: 'Welcome to PriceRadar!',
      message: 'Track prices and get alerts when products go on sale. Click on any product page to start tracking!',
      priority: 2
    });
  }
  
  // Set up alarm for periodic price checks
  chrome.alarms.create('checkPrices', {
    delayInMinutes: 1,
    periodInMinutes: 360 // 6 hours
  });
});

// Handle alarms
chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === 'checkPrices') {
    await checkPricesAndNotify();
  }
});

// Check prices for all tracked products and alerts
async function checkPricesAndNotify() {
  console.log('PriceRadar: Checking prices...');
  
  const data = await chrome.storage.local.get(['priceAlerts', 'trackedProducts', 'settings']);
  const alerts = data.priceAlerts || [];
  const tracked = data.trackedProducts || [];
  const settings = data.settings || { notificationsEnabled: true };
  
  if (!settings.notificationsEnabled) {
    console.log('Notifications disabled, skipping check');
    return;
  }
  
  // Update last checked timestamp
  await chrome.storage.local.set({ lastChecked: new Date().toISOString() });
  
  // Check each alert
  for (const alert of alerts) {
    try {
      // In a real extension, we would fetch the current price from the product URL
      // For demo, we'll simulate price changes
      const currentPrice = simulatePriceChange(alert.product.currentPrice);
      
      if (currentPrice <= alert.targetPrice) {
        chrome.notifications.create(`alert-${alert.id}`, {
          type: 'basic',
          iconUrl: 'icons/icon128.png',
          title: '🎉 Price Drop Alert!',
          message: `${truncate(alert.product.title, 50)} is now $${currentPrice} (your target: $${alert.targetPrice})`,
          priority: 2,
          buttons: [
            { title: 'View Product' }
          ]
        });
      }
    } catch (error) {
      console.error('Error checking alert:', error);
    }
  }
  
  // Check tracked products for significant price drops
  for (const product of tracked) {
    try {
      const currentPrice = simulatePriceChange(product.currentPrice);
      const priceDrop = ((product.currentPrice - currentPrice) / product.currentPrice) * 100;
      
      if (priceDrop >= 10) {
        chrome.notifications.create(`tracked-${Date.now()}`, {
          type: 'basic',
          iconUrl: 'icons/icon128.png',
          title: '📉 Price Drop Detected!',
          message: `${truncate(product.title, 50)} dropped ${Math.round(priceDrop)}% to $${currentPrice}`,
          priority: 1
        });
      }
    } catch (error) {
      console.error('Error checking tracked product:', error);
    }
  }
}

// Simulate price change for demo purposes
// In real extension, this would fetch actual prices from product pages
function simulatePriceChange(originalPrice) {
  const changePercent = (Math.random() - 0.3) * 0.2; // Bias towards price drops
  const newPrice = originalPrice * (1 + changePercent);
  return Math.round(newPrice * 100) / 100;
}

// Truncate text
function truncate(text, maxLength) {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
}

// Handle notification clicks
chrome.notifications.onClicked.addListener(async (notificationId) => {
  console.log('Notification clicked:', notificationId);
  
  if (notificationId.startsWith('alert-')) {
    const alertId = parseInt(notificationId.replace('alert-', ''));
    const data = await chrome.storage.local.get('priceAlerts');
    const alert = (data.priceAlerts || []).find(a => a.id === alertId);
    
    if (alert && alert.product.url) {
      chrome.tabs.create({ url: alert.product.url });
    }
  }
  
  chrome.notifications.clear(notificationId);
});

// Handle notification button clicks
chrome.notifications.onButtonClicked.addListener(async (notificationId, buttonIndex) => {
  if (buttonIndex === 0) {
    // "View Product" button clicked
    if (notificationId.startsWith('alert-')) {
      const alertId = parseInt(notificationId.replace('alert-', ''));
      const data = await chrome.storage.local.get('priceAlerts');
      const alert = (data.priceAlerts || []).find(a => a.id === alertId);
      
      if (alert && alert.product.url) {
        chrome.tabs.create({ url: alert.product.url });
      }
    }
  }
  
  chrome.notifications.clear(notificationId);
});

// Context menu for quick actions - works on ALL websites
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'trackProduct',
    title: 'Analyze with PriceRadar AI',
    contexts: ['page', 'link']
  });
  
  chrome.contextMenus.create({
    id: 'trackSelection',
    title: 'Search for this product',
    contexts: ['selection']
  });
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'trackProduct') {
    // Open popup for analysis
    chrome.action.openPopup();
  } else if (info.menuItemId === 'trackSelection') {
    // Search for selected text
    const searchQuery = encodeURIComponent(info.selectionText);
    chrome.tabs.create({ url: `https://priceradar.io/search?q=${searchQuery}` });
  }
});

// Listen for messages from popup or content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getAlerts') {
    chrome.storage.local.get('priceAlerts').then(data => {
      sendResponse({ alerts: data.priceAlerts || [] });
    });
    return true;
  }
  
  if (request.action === 'getTracked') {
    chrome.storage.local.get('trackedProducts').then(data => {
      sendResponse({ products: data.trackedProducts || [] });
    });
    return true;
  }
  
  if (request.action === 'deleteAlert') {
    chrome.storage.local.get('priceAlerts').then(async data => {
      const alerts = (data.priceAlerts || []).filter(a => a.id !== request.alertId);
      await chrome.storage.local.set({ priceAlerts: alerts });
      sendResponse({ success: true });
    });
    return true;
  }
  
  if (request.action === 'deleteTracked') {
    chrome.storage.local.get('trackedProducts').then(async data => {
      const products = (data.trackedProducts || []).filter(p => p.url !== request.productUrl);
      await chrome.storage.local.set({ trackedProducts: products });
      sendResponse({ success: true });
    });
    return true;
  }
  
  if (request.action === 'checkPricesNow') {
    checkPricesAndNotify().then(() => {
      sendResponse({ success: true });
    });
    return true;
  }
});

// Badge update - show number of active alerts
async function updateBadge() {
  const data = await chrome.storage.local.get(['priceAlerts', 'trackedProducts']);
  const total = (data.priceAlerts?.length || 0) + (data.trackedProducts?.length || 0);
  
  if (total > 0) {
    chrome.action.setBadgeText({ text: total.toString() });
    chrome.action.setBadgeBackgroundColor({ color: '#3b82f6' });
  } else {
    chrome.action.setBadgeText({ text: '' });
  }
}

// Update badge when storage changes
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'local' && (changes.priceAlerts || changes.trackedProducts)) {
    updateBadge();
  }
});

// Initial badge update
updateBadge();

console.log('PriceRadar background service worker initialized');
