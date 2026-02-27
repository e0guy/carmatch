// src/utils/fipe.js
const BASE_URL = "/api-fipe";
const memoryCache = new Map();

async function fetchJson(url, { timeoutMs = 12000 } = {}) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`HTTP ${res.status} ${text}`.slice(0, 200));
    }
    return await res.json();
  } finally {
    clearTimeout(id);
  }
}

function cacheGet(key) {
  return memoryCache.get(key);
}
function cacheSet(key, value) {
  memoryCache.set(key, value);
  return value;
}

export async function fetchBrands({ vehicleType = "cars" } = {}) {
  const key = `brands:${vehicleType}`;

  // ✅ localStorage cache
  const saved = localStorage.getItem(key);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {}
  }

  // cache em memória
  const cached = cacheGet(key);
  if (cached) return cached;

  const url = `${BASE_URL}/${vehicleType}/brands`;
  const data = await fetchJson(url);

  cacheSet(key, data);
  localStorage.setItem(key, JSON.stringify(data));

  return data;
}

export async function fetchModels(brandId, { vehicleType = "cars" } = {}) {
  const key = `models:${vehicleType}:${brandId}`;
  const cached = cacheGet(key);
  if (cached) return cached;

  const url = `${BASE_URL}/${vehicleType}/brands/${brandId}/models`;
  const data = await fetchJson(url);
  return cacheSet(key, data);
}

export async function fetchYears(brandId, modelId, { vehicleType = "cars" } = {}) {
  const key = `years:${vehicleType}:${brandId}:${modelId}`;
  const cached = cacheGet(key);
  if (cached) return cached;

  const url = `${BASE_URL}/${vehicleType}/brands/${brandId}/models/${modelId}/years`;
  const data = await fetchJson(url);
  return cacheSet(key, data);
}

export async function fetchVehicleInfo(brandId, modelId, yearId, { vehicleType = "cars" } = {}) {
  const key = `info:${vehicleType}:${brandId}:${modelId}:${yearId}`;
  const cached = cacheGet(key);
  if (cached) return cached;

  const url = `${BASE_URL}/${vehicleType}/brands/${brandId}/models/${modelId}/years/${yearId}`;
  const data = await fetchJson(url);
  return cacheSet(key, data);
}

export function parseBRLToNumber(priceText) {
  if (!priceText) return null;
  const only = String(priceText)
    .replace(/[^\d,]/g, "")
    .replace(/\./g, "")
    .replace(",", ".");
  const n = Number(only);
  return Number.isFinite(n) ? n : null;
}