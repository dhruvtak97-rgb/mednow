require("dotenv").config();
const mongoose = require("mongoose");
const Medicine = require("./models/Medicine");
const PharmacyStock = require("./models/PharmacyStock");
const Pharmacy = require("./models/Pharmacy");

const MEDICINES = [
  { name: "Paracetamol 500mg", genericName: "Paracetamol", brand: "Crocin", category: "Pain Relief", requiresRx: false, unit: "strip", price: 25, mrp: 30, stockQty: 100 },
  { name: "Cetirizine 10mg", genericName: "Cetirizine", brand: "Zyrtec", category: "Allergy", requiresRx: false, unit: "strip", price: 18, mrp: 22, stockQty: 80 },
  { name: "Ibuprofen 400mg", genericName: "Ibuprofen", brand: "Brufen", category: "Pain Relief", requiresRx: false, unit: "strip", price: 32, mrp: 38, stockQty: 60 },
  { name: "Vitamin C 500mg", genericName: "Ascorbic Acid", brand: "Limcee", category: "Wellness", requiresRx: false, unit: "bottle", price: 45, mrp: 55, stockQty: 50 },
  { name: "ORS Powder", genericName: "Oral Rehydration Salts", brand: "Electral", category: "Wellness", requiresRx: false, unit: "sachet", price: 20, mrp: 25, stockQty: 120 },
  { name: "Omeprazole 20mg", genericName: "Omeprazole", brand: "Omez", category: "Digestive Health", requiresRx: false, unit: "strip", price: 40, mrp: 48, stockQty: 70 },
  { name: "Amoxicillin 500mg", genericName: "Amoxicillin", brand: "Mox", category: "Antibiotics", requiresRx: true, unit: "strip", price: 65, mrp: 78, stockQty: 40 },
  { name: "Cough Syrup", genericName: "Dextromethorphan", brand: "Benadryl", category: "Cold & Cough", requiresRx: false, unit: "bottle", price: 95, mrp: 110, stockQty: 35 },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");

  const pharmacy = await Pharmacy.findOne({ name: "City Pharmacy" });
  if (!pharmacy) {
    console.error("No pharmacy named 'City Pharmacy' found - create one first.");
    process.exit(1);
  }

  for (const item of MEDICINES) {
    const medicine = await Medicine.findOneAndUpdate(
      { name: item.name },
      {
        name: item.name,
        genericName: item.genericName,
        brand: item.brand,
        category: item.category,
        requiresRx: item.requiresRx,
        unit: item.unit,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    await PharmacyStock.findOneAndUpdate(
      { pharmacy: pharmacy._id, medicine: medicine._id },
      { price: item.price, mrp: item.mrp, stockQty: item.stockQty, isAvailable: true },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    console.log(`Seeded: ${item.name}`);
  }

  console.log("Done. Disconnecting.");
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});