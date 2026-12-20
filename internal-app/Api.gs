// Api.gs

/**
 * Fetches the live exchange rate for a given currency against INR.
 * Uses a free public API: ExchangeRate-API (No key required for open endpoint).
 * Example: fetchLiveRate("USD") returns the INR value of 1 USD.
 */
function fetchLiveRate(currency) {
  try {
    currency = currency.toUpperCase().trim();
    const url = `https://open.er-api.com/v6/latest/${currency}`;
    
    // Add caching to prevent hitting the API too often (Apps Script CacheService)
    const cache = CacheService.getScriptCache();
    const cachedRate = cache.get(`rate_${currency}`);
    
    if (cachedRate) {
      return { success: true, rate: parseFloat(cachedRate), source: "cache" };
    }
    
    const response = UrlFetchApp.fetch(url);
    const data = JSON.parse(response.getContentText());
    
    if (data && data.rates && data.rates.INR) {
      // Cache the rate for 15 minutes (900 seconds)
      cache.put(`rate_${currency}`, data.rates.INR.toString(), 900);
      return { success: true, rate: data.rates.INR, source: "api" };
    } else {
      return { success: false, message: "Currency not found or API error." };
    }
  } catch (e) {
    return { success: false, message: "API Error: " + e.message };
  }
}
