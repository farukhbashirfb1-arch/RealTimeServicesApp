export function haversineKm(a, b) {
  if (a?.lat == null || a?.lng == null || b?.lat == null || b?.lng == null) return null;
  const lat1 = Number(a.lat), lng1 = Number(a.lng), lat2 = Number(b.lat), lng2 = Number(b.lng);
  if (![lat1, lng1, lat2, lng2].every(Number.isFinite)) return null;
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const s1 = Math.sin(dLat / 2) ** 2;
  const s2 = Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s1 + s2));
}

export function rankBids(bids, requestLocation, weights = { price: 0.4, rating: 0.3, distance: 0.3 }) {
  if (!bids.length) return [];
  const prices = bids.map(b => b.amount);
  const ratings = bids.map(b => b.provider?.ratingAvg || 0);
  const distances = bids.map(b => haversineKm(requestLocation, b.provider?.location) ?? 9999);
  const minP = Math.min(...prices), maxP = Math.max(...prices);
  const minR = Math.min(...ratings), maxR = Math.max(...ratings);
  const minD = Math.min(...distances), maxD = Math.max(...distances);
  const norm = (v, min, max, invert = false) => {
    if (max === min) return 1;
    const n = (v - min) / (max - min);
    return invert ? 1 - n : n;
  };
  return bids.map((b, i) => {
    const distanceKm = distances[i] === 9999 ? null : distances[i];
    const priceScore = norm(prices[i], minP, maxP, true);
    const ratingScore = norm(ratings[i], minR, maxR, false);
    const distanceScore = distanceKm == null ? 0.5 : norm(distances[i], minD, maxD, true);
    const score = weights.price * priceScore + weights.rating * ratingScore + weights.distance * distanceScore;
    return { ...b, distanceKm, score: Number(score.toFixed(4)) };
  }).sort((a, b) => b.score - a.score);
}
