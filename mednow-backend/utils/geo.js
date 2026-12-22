// Haversine formula: straight-line distance in km between two [lng, lat] points.
// MongoDB's $nearSphere already ranks results by real distance, but we also expose
// this so the matching engine and API responses can show a human-readable "X km away".
function distanceKm([lng1, lat1], [lng2, lat2]) {
  const R = 6371; // Earth radius in km
  const toRad = (deg) => (deg * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

// Very rough ETA estimate for a first pass - packing time + travel time at an
// assumed average city speed. Replace with real Maps API directions later (Phase 2).
function estimateEtaMinutes(distanceInKm, avgSpeedKmh = 20, packingMinutes = 5) {
  const travelMinutes = (distanceInKm / avgSpeedKmh) * 60;
  return Math.ceil(packingMinutes + travelMinutes);
}

module.exports = { distanceKm, estimateEtaMinutes };
