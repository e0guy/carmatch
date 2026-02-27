import { getPriceOptions } from "./pricing";

export function getAffordableCars(
  cars,
  { budget, minYear = 2008, maxYear = 2025, condition = "any", limit = 30 } = {}
) {
  const b = Number(budget || 0);
  const nowYear = Math.min(new Date().getFullYear(), 2025);

  const results = [];

  for (const car of cars) {
    const start = Math.max(minYear, car.minYear || minYear);
    const end = Math.min(maxYear, car.maxYear || maxYear);

    for (let year = start; year <= end; year++) {
      const prices = getPriceOptions({ baseNewPrice: car.baseNewPrice, year, nowYear });

      const candidates =
        condition === "any"
          ? [
              { condition: "new", price: prices.new },
              { condition: "semi", price: prices.semi },
              { condition: "used", price: prices.used },
            ]
          : [{ condition, price: prices[condition] }];

      for (const c of candidates) {
        if (!Number.isFinite(c.price)) continue;
        if (b > 0 && c.price > b) continue;

        results.push({
          id: car.id,
          title: `${car.brand} ${car.model} ${year}`,
          brand: car.brand,
          model: car.model,
          year,
          condition: c.condition,
          price: c.price,
          segment: car.segment,
          body: car.body,
          fuel: car.fuel,
        });
      }
    }
  }

  results.sort((a, b2) => a.price - b2.price || b2.year - a.year);
  return results.slice(0, limit);
}