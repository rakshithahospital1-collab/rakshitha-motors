/**
 * Dealer-specific content: prices, stock, offers, team, service.
 *
 * DEMO_MODE = true means the values below are SAMPLES for the client preview.
 * Replace them with Rakshitha Motors' real price list, stock and offers, then set DEMO_MODE = false
 * (the "Demo data" tag on the site disappears).
 */

export const DEMO_MODE = true;

/** Ex-showroom prices in ₹ (sample values for the demo). */
export const exShowroom: Record<string, number> = {
  "xtreme-160r-4v": 140000,
  "xtreme-125r": 98000,
  "xpulse-210": 182000,
  "karizma-xmr": 180000,
  "splendor-plus-xtec-2": 81000,
  "super-splendor-xtec": 86000,
  "hf-deluxe": 60000,
  "glamour-x": 90000,
  "passion-plus": 80000,
  "destini-125": 86000,
  "xoom-110": 75000,
  "xoom-125": 90000,
  "xoom-160": 150000,
  "pleasure-plus-xtec": 73000,
  "vida-v2-plus": 85000,
};

/** On-road calculation inputs (sample rates — confirm with the dealership / RTO). */
export const onRoadRates = {
  rtoPercent: 12,
  rtoPercentElectric: 0,
  insuranceBase: 5500,
  insurancePercent: 1.2,
  handling: 1500,
  accessoriesPack: 2500,
};

export function onRoadBreakdown(modelId: string, electric = false, withAccessories = true) {
  const price = exShowroom[modelId] ?? 0;
  const rto = Math.round((price * (electric ? onRoadRates.rtoPercentElectric : onRoadRates.rtoPercent)) / 100);
  const insurance = Math.round(onRoadRates.insuranceBase + (price * onRoadRates.insurancePercent) / 100);
  const handling = onRoadRates.handling;
  const accessories = withAccessories ? onRoadRates.accessoriesPack : 0;
  return { price, rto, insurance, handling, accessories, total: price + rto + insurance + handling + accessories };
}

export type Colour = { name: string; hex: string; inStock: boolean };

const motorcycleColours: Colour[] = [
  { name: "Black", hex: "#1b1b1f", inStock: true },
  { name: "Sports Red", hex: "#c62828", inStock: true },
  { name: "Matte Grey", hex: "#6b6d74", inStock: false },
];
const scooterColours: Colour[] = [
  { name: "Graphite Grey", hex: "#4a4c55", inStock: true },
  { name: "Pearl White", hex: "#ecebe6", inStock: true },
  { name: "Ocean Blue", hex: "#1f5f9a", inStock: false },
];
const electricColours: Colour[] = [
  { name: "Matte White", hex: "#f1f1ee", inStock: true },
  { name: "Matte Black", hex: "#25252a", inStock: false },
];

export function coloursFor(category: string): Colour[] {
  if (category === "Scooters") return scooterColours;
  if (category === "Electric") return electricColours;
  return motorcycleColours;
}

/** Sample stock counts per model for the demo. */
export const stockCount: Record<string, number> = {
  "xtreme-160r-4v": 3,
  "xtreme-125r": 5,
  "xpulse-210": 1,
  "karizma-xmr": 2,
  "splendor-plus-xtec-2": 8,
  "super-splendor-xtec": 4,
  "hf-deluxe": 6,
  "glamour-x": 3,
  "passion-plus": 4,
  "destini-125": 3,
  "xoom-110": 5,
  "xoom-125": 2,
  "xoom-160": 0,
  "pleasure-plus-xtec": 4,
  "vida-v2-plus": 2,
};

export const todayAtRakshitha = {
  offerTitle: "Exchange bonus on all scooters this month",
  inStockModels: Object.values(stockCount).filter((count) => count > 0).length,
  deliveriesThisWeek: 12,
  serviceSlotsToday: 6,
};

export const offers = [
  {
    tag: "Exchange",
    title: "Exchange bonus on scooters",
    text: "Bring your old two-wheeler and get an extra exchange bonus on any Xoom, Destini or Pleasure+.",
    validTill: "31 Dec",
  },
  {
    tag: "Finance",
    title: "Low down payment plans",
    text: "Ride home with a low down payment and EMIs that fit your monthly budget. Subject to lender approval.",
    validTill: "31 Dec",
  },
  {
    tag: "Service",
    title: "Free pickup on your first service",
    text: "For new customers this month — we collect your vehicle for the first service and bring it back.",
    validTill: "31 Dec",
  },
  {
    tag: "Accessories",
    title: "Accessory pack with every motorcycle",
    text: "Get a helmet, seat cover and mobile holder pack with selected motorcycle purchases.",
    validTill: "15 Jan",
  },
] as const;

export const team = [
  { role: "Showroom manager", name: "Name to be added", initials: "SM" },
  { role: "Sales advisor", name: "Name to be added", initials: "SA" },
  { role: "Service advisor", name: "Name to be added", initials: "SV" },
  { role: "Finance desk", name: "Name to be added", initials: "FD" },
] as const;

export const servicePrices = [
  { item: "Periodic service (100–125 cc)", price: "from ₹650" },
  { item: "Periodic service (150 cc and above)", price: "from ₹950" },
  { item: "Engine oil change", price: "from ₹350" },
  { item: "Brake shoe / pad replacement", price: "from ₹300" },
  { item: "Full wash and polish", price: "₹250" },
  { item: "Pickup & drop (within city limits)", price: "₹150" },
] as const;

export const serviceSlots = ["9:30 AM", "10:30 AM", "11:30 AM", "12:30 PM", "2:30 PM", "3:30 PM", "4:30 PM", "5:30 PM"] as const;

/** Sample leads so the demo dashboard isn't empty. */
export const demoLeads = [
  { id: "LDEMO1", kind: "testRide", name: "Demo lead 1", mobile: "90000 00001", model: "Xtreme 160R 4V", source: "facebook", medium: "paid", status: "new", hoursAgo: 1 },
  { id: "LDEMO2", kind: "price", name: "Demo lead 2", mobile: "90000 00002", model: "Xoom 125", source: "google", medium: "organic", status: "contacted", hoursAgo: 3 },
  { id: "LDEMO3", kind: "service", name: "Demo lead 3", mobile: "90000 00003", model: "Splendor+ XTEC 2.0", source: "direct", medium: "none", status: "booked", hoursAgo: 5 },
  { id: "LDEMO4", kind: "exchange", name: "Demo lead 4", mobile: "90000 00004", model: "Glamour X", source: "instagram", medium: "social", status: "testRide", hoursAgo: 20 },
  { id: "LDEMO5", kind: "finance", name: "Demo lead 5", mobile: "90000 00005", model: "Xpulse 210", source: "facebook", medium: "paid", status: "contacted", hoursAgo: 26 },
  { id: "LDEMO6", kind: "testRide", name: "Demo lead 6", mobile: "90000 00006", model: "Destini 125", source: "google", medium: "cpc", status: "delivered", hoursAgo: 72 },
  { id: "LDEMO7", kind: "contact", name: "Demo lead 7", mobile: "90000 00007", model: "", source: "google", medium: "organic", status: "lost", hoursAgo: 96 },
  { id: "LDEMO8", kind: "price", name: "Demo lead 8", mobile: "90000 00008", model: "Vida V2 Plus", source: "facebook", medium: "paid", status: "new", hoursAgo: 2 },
] as const;

export const rupee = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
