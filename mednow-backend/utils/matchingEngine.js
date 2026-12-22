const Pharmacy = require("../models/Pharmacy");
const PharmacyStock = require("../models/PharmacyStock");
const Rider = require("../models/Rider");
const { distanceKm, estimateEtaMinutes } = require("./geo");

/**
 * Finds the best pharmacy to fulfill an order: online + license-verified +
 * within radius + has every requested item in stock, ranked by distance.
 * This is "stock availability + distance" from the roadmap's matching logic.
 */
async function findFulfillablePharmacy(items, [lng, lat], radiusKm) {
  const radius = radiusKm || Number(process.env.DEFAULT_SEARCH_RADIUS_KM) || 3;

  const candidates = await Pharmacy.find({
    isOnline: true,
    licenseVerified: true,
    location: {
      $near: {
        $geometry: { type: "Point", coordinates: [lng, lat] },
        $maxDistance: radius * 1000, // meters
      },
    },
  });

  const medicineIds = items.map((i) => i.medicine);

  for (const pharmacy of candidates) {
    const stockEntries = await PharmacyStock.find({
      pharmacy: pharmacy._id,
      medicine: { $in: medicineIds },
      isAvailable: true,
    });

    const stockByMedicine = new Map(stockEntries.map((s) => [String(s.medicine), s]));

    const canFulfillAll = items.every((item) => {
      const stock = stockByMedicine.get(String(item.medicine));
      return stock && stock.stockQty >= item.qty;
    });

    if (canFulfillAll) {
      const dist = distanceKm(pharmacy.location.coordinates, [lng, lat]);
      return {
        pharmacy,
        distanceKm: Number(dist.toFixed(2)),
        priced: items.map((item) => {
          const stock = stockByMedicine.get(String(item.medicine));
          return { ...item, price: stock.price };
        }),
      };
    }
    // else: doesn't have full stock, try next nearest candidate (partial-fulfillment
    // / splitting across pharmacies is a good Phase 3+ extension, not in v1 scope).
  }

  return null; // no pharmacy nearby can fulfill the whole order
}

/**
 * Finds the nearest available (online, not on a delivery) rider to a pickup point.
 * "rider already stationed nearby" from the roadmap, not called in from far away.
 */
async function findNearestRider([lng, lat], radiusKm) {
  const radius = radiusKm || Number(process.env.RIDER_SEARCH_RADIUS_KM) || 5;

  const rider = await Rider.findOne({
    isAvailable: true,
    activeOrder: null,
    currentLocation: {
      $near: {
        $geometry: { type: "Point", coordinates: [lng, lat] },
        $maxDistance: radius * 1000,
      },
    },
  });

  if (!rider) return null;

  const dist = distanceKm(rider.currentLocation.coordinates, [lng, lat]);
  return { rider, distanceKm: Number(dist.toFixed(2)) };
}

/**
 * Combines pharmacy + rider distance into a single ETA estimate for the
 * customer-facing countdown. Pickup leg (rider -> pharmacy) plus
 * delivery leg (pharmacy -> customer) plus fixed packing time.
 */
function estimateOrderEta({ riderToPharmacyKm, pharmacyToCustomerKm }) {
  const pickupEta = estimateEtaMinutes(riderToPharmacyKm, 25, 0);
  const deliveryEta = estimateEtaMinutes(pharmacyToCustomerKm, 25, 5); // 5 min packing baked in
  return pickupEta + deliveryEta;
}

module.exports = { findFulfillablePharmacy, findNearestRider, estimateOrderEta };
