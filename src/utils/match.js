function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function rankCars(userPrefs, cars) {
  const weights = {
    comfort: clamp(Number(userPrefs.comfort ?? 5), 0, 10),
    economy: clamp(Number(userPrefs.economy ?? 5), 0, 10),
    maintenance: clamp(Number(userPrefs.maintenance ?? 5), 0, 10),
    performance: clamp(Number(userPrefs.performance ?? 5), 0, 10),
  };

  const maxPrice = Number(userPrefs.maxPrice || 0);

  const ranked = cars.map((car) => {
    const a = car.attributes || { comfort: 6, economy: 6, maintenance: 6, performance: 6 };

    let score =
      a.comfort * weights.comfort +
      a.economy * weights.economy +
      a.maintenance * weights.maintenance +
      a.performance * weights.performance;

    const priceNumber = Number(car.marketPrice ?? null);

    // Penaliza se estourar orçamento
    if (maxPrice > 0 && Number.isFinite(priceNumber) && priceNumber > maxPrice) {
      const diff = (priceNumber - maxPrice) / maxPrice;
      score -= score * clamp(diff, 0, 1);
    }

    return { ...car, score, priceNumber };
  });

  ranked.sort((a, b) => b.score - a.score);
  return ranked;
}