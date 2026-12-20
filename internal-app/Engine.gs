// Engine.gs

/**
 * Executes the core Decision Engine logic.
 * Triggered from the frontend.
 */
function calculateInsights(currency, amount) {
  try {
    currency = currency.toUpperCase().trim();
    const ss = getDb();
    
    // 1. Fetch Live Rate
    const apiRes = fetchLiveRate(currency);
    if (!apiRes.success) throw new Error("Could not fetch Live Rate: " + apiRes.message);
    const liveRate = parseFloat(apiRes.rate);
    
    // 2. Fetch Margin Config from Sheet
    const configSheet = ss.getSheetByName("LiveRatesConfig");
    const configData = configSheet.getDataRange().getValues();
    let margin = 0.50; // Default margin fallback
    
    // Start from 1 to skip header
    for (let i = 1; i < configData.length; i++) {
      if (configData[i][0] === currency) {
        margin = parseFloat(configData[i][1]) || margin;
        break;
      }
    }
    
    // 3. Calculate Range
    const minRate = (liveRate - margin).toFixed(4);
    const maxRate = (liveRate + margin).toFixed(4);
    
    // 4. Calculate INR Value Placeholder (Logic to be finalized by User later)
    // For now, we will simply do Amount * LiveRate
    const inrValuePlaceholder = (amount * liveRate).toFixed(2); 
    
    // 5. Fetch Competitor Rates
    const compSheet = ss.getSheetByName("CompetitorRates");
    const compData = compSheet.getDataRange().getValues();
    let compBuy = null;
    let compSell = null;
    let compVendor = "N/A";
    
    // Traverse backwards to get the most recent entry for this currency
    for (let i = compData.length - 1; i >= 1; i--) {
      if (compData[i][2] === currency) {
        compVendor = compData[i][1];
        compBuy = parseFloat(compData[i][3]);
        compSell = parseFloat(compData[i][4]);
        break;
      }
    }
    
    // 6. Generate Smart Insight Decision
    let decision = "You are in a competitive range.";
    if (compBuy && parseFloat(maxRate) > compBuy) {
      decision = `Overpriced: Your max rate (${maxRate}) is higher than ${compVendor}'s buy rate (${compBuy}).`;
    } else if (compSell && parseFloat(minRate) < compSell) {
      decision = `Aggressive: Your min rate (${minRate}) is lower than ${compVendor}'s sell rate (${compSell}).`;
    }
    
    // 7. Log to Calculations Sheet
    const calcSheet = ss.getSheetByName("Calculations");
    calcSheet.appendRow([
      new Date(),
      currency,
      amount,
      liveRate,
      minRate,
      maxRate,
      compBuy || "N/A",
      compSell || "N/A",
      inrValuePlaceholder,
      decision
    ]);
    
    return {
      success: true,
      data: {
        liveRate: liveRate,
        marginApplied: margin,
        min: minRate,
        max: maxRate,
        inrValue: inrValuePlaceholder,
        compBuy: compBuy,
        compSell: compSell,
        compVendor: compVendor,
        decision: decision
      }
    };
    
  } catch (e) {
    return { success: false, message: e.message };
  }
}
