// Free reference-rate service. Primary: ExchangeRate-API open access (daily,
// attribution required, commercial conversion use permitted, no redistribution).
// Fallback: Frankfurter blended central-bank reference rates (no key).
// These are indicative reference rates, not Meta Forex dealing rates.
const CACHE_KEY = 'metaforex-reference-rates-v1';
const CACHE_MS = 6 * 60 * 60 * 1000;
let inflight = null;

function validRates(rates) {
  return rates && ['INR','USD','EUR','GBP','AED','SGD','AUD','CAD','JPY'].every(
    (c) => Number.isFinite(Number(rates[c])) && Number(rates[c]) > 0
  );
}
function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    return validRates(data.rates) ? data : null;
  } catch { return null; }
}
function writeCache(data) {
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch { /* private mode */ }
}
async function fromExchangeRateApi() {
  const res = await fetch('https://open.er-api.com/v6/latest/USD');
  if (!res.ok) throw new Error(`rates ${res.status}`);
  const json = await res.json();
  if (json.result !== 'success' || !validRates(json.rates)) throw new Error('rates invalid');
  return {
    base: 'USD', rates: json.rates, source: 'ExchangeRate-API',
    sourceUrl: 'https://www.exchangerate-api.com',
    updatedAt: json.time_last_update_utc || new Date().toISOString(),
    fetchedAt: Date.now(),
  };
}
async function fromFrankfurter() {
  const quotes = 'INR,EUR,GBP,AED,SGD,AUD,CAD,CHF,JPY,SAR,QAR,KWD,THB,MYR';
  const res = await fetch(`https://api.frankfurter.dev/v2/rates?base=USD&quotes=${quotes}`);
  if (!res.ok) throw new Error(`frankfurter ${res.status}`);
  const rows = await res.json();
  const rates = { USD: 1 };
  let date = null;
  for (const row of Array.isArray(rows) ? rows : []) {
    if (row.quote && Number(row.rate) > 0) { rates[row.quote] = Number(row.rate); date = row.date || date; }
  }
  if (!validRates(rates)) throw new Error('frankfurter invalid');
  return {
    base: 'USD', rates, source: 'Frankfurter',
    sourceUrl: 'https://frankfurter.dev',
    updatedAt: date || new Date().toISOString(), fetchedAt: Date.now(),
  };
}
export async function getReferenceRates() {
  const cached = readCache();
  if (cached && Date.now() - cached.fetchedAt < CACHE_MS) return { ...cached, stale: false };
  if (!inflight) {
    inflight = (async () => {
      try { const data = await fromExchangeRateApi(); writeCache(data); return { ...data, stale: false }; }
      catch {
        try { const data = await fromFrankfurter(); writeCache(data); return { ...data, stale: false }; }
        catch {
          if (cached) return { ...cached, stale: true };
          throw new Error('Reference rates unavailable');
        }
      } finally { inflight = null; }
    })();
  }
  return inflight;
}
export function inrPerUnit(rates, code) {
  if (!rates || !rates.INR || !rates[code]) return null;
  return rates.INR / rates[code];
}
