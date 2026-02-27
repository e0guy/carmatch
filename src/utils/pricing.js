function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

export function estimatePrice({ baseNewPrice, year, condition, nowYear }) {
  const base = Number(baseNewPrice || 0);
  if (!Number.isFinite(base) || base <= 0) return null;

  const age = clamp(nowYear - year, 0, 30);

  let price = base;
  if (age >= 1) {
    price *= 1 - 0.18;
    const extraYears = age - 1;
    price *= Math.pow(1 - 0.10, extraYears);
  }

  if (condition === "new") return Math.round(base);
  if (condition === "semi") return Math.round(price * 1.05);
  return Math.round(price);
}

export function getPriceOptions({ baseNewPrice, year, nowYear }) {
  return {
    new: estimatePrice({ baseNewPrice, year, condition: "new", nowYear }),
    semi: estimatePrice({ baseNewPrice, year, condition: "semi", nowYear }),
    used: estimatePrice({ baseNewPrice, year, condition: "used", nowYear }),
  };
}