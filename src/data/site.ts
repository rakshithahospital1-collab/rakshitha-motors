import { z } from "zod";

export const siteInfo = {
  name: "Rakshitha Motors",
  descriptor: "Authorized Hero MotoCorp Dealer",
  domain: "rakshithamotors.com",
  email: "info@rakshithamotors.com",
  phone: "",
  whatsappNumber: "",
  address: "",
  city: "",
  hours: "",
  logoPath: "/hero-logo.png",
  disclaimer:
    "Rakshitha Motors is an authorized dealer of Hero MotoCorp Ltd. Hero and model names are trademarks of Hero MotoCorp Ltd.",
} as const;

export const seoPages = {
  home: {
    title: "Rakshitha Motors | Authorized Hero Dealer",
    description:
      "Discover Hero motorcycles, scooters and Vida electric scooters, book service, explore exchange and find genuine parts at Rakshitha Motors.",
  },
  motorcycles: {
    title: "Hero Motorcycles | Rakshitha Motors",
    description:
      "Explore the Hero motorcycle range at Rakshitha Motors, from Xtreme, Xpulse and Karizma to Splendor+, Glamour and Passion+. Enquire or book a test ride.",
  },
  scooters: {
    title: "Hero Scooters | Rakshitha Motors",
    description:
      "Find a Hero scooter for your everyday ride. Explore Xoom, Destini and Pleasure+ models with Rakshitha Motors.",
  },
  electric: {
    title: "Vida Electric by Hero | Rakshitha Motors",
    description:
      "Explore Vida electric scooters by Hero at Rakshitha Motors, including the Vida V2 Plus. Ask us about a test ride.",
  },
  services: {
    title: "Hero Two-Wheeler Service | Rakshitha Motors",
    description:
      "Book periodic service, repairs, genuine Hero parts, accessories, insurance renewal or washing at Rakshitha Motors.",
  },
  pickup: {
    title: "Pickup & Drop Service | Rakshitha Motors",
    description:
      "Request two-wheeler service pickup and delivery from Rakshitha Motors. Share your address and preferred date to enquire.",
  },
  exchange: {
    title: "Two-Wheeler Exchange | Rakshitha Motors",
    description:
      "Share details of your current two-wheeler and explore exchanging it for a new Hero with Rakshitha Motors.",
  },
  about: {
    title: "About Rakshitha Motors | Hero Dealer",
    description:
      "Meet Rakshitha Motors, an authorized Hero MotoCorp dealer for vehicle sales, service and genuine parts.",
  },
  finance: {
    title: "Two-Wheeler Finance & EMI | Rakshitha Motors",
    description:
      "Estimate your EMI on a new Hero motorcycle or scooter, check the documents you need and ask Rakshitha Motors about finance options.",
  },
  contact: {
    title: "Contact Rakshitha Motors | Hero Dealer",
    description:
      "Contact Rakshitha Motors for vehicle enquiries, service bookings, genuine parts and dealership information.",
  },
} as const;

export type SeoPage = keyof typeof seoPages;

export function getPageMeta(page: SeoPage) {
  const { title, description } = seoPages[page];
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
}

export const navItems = [
  { label: "Home", to: "/" },
  { label: "Motorcycles", to: "/motorcycles" },
  { label: "Scooters", to: "/scooters" },
  { label: "Vida Electric", to: "/electric" },
  { label: "Services", to: "/services" },
  { label: "Pickup & Drop", to: "/pickup-drop" },
  { label: "Offers", to: "/offers" },
  { label: "Finance", to: "/finance" },
  { label: "Exchange", to: "/exchange" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export type SitePath = (typeof navItems)[number]["to"];
export type VehicleCategory = "Motorcycles" | "Scooters" | "Electric";

export const categoryInfo: Record<VehicleCategory, { image: string; path: SitePath; intro: string; title: string }> = {
  Motorcycles: {
    image: "/images/category-motorcycles.webp",
    path: "/motorcycles",
    title: "A motorcycle for every kind of journey.",
    intro: "From spirited city rides to longer journeys, find a motorcycle that feels like yours.",
  },
  Scooters: {
    image: "/images/category-scooters.webp",
    path: "/scooters",
    title: "Everyday journeys, a little easier.",
    intro: "Everyday ease, thoughtful details and a range made for the way you move.",
  },
  Electric: {
    image: "/images/category-electric.webp",
    path: "/electric",
    title: "Meet your next electric ride.",
    intro: "Explore electric mobility from Hero with Vida and discover a quieter way to move through the city.",
  },
};

const standardHighlights = [
  "Ask about available variants and colours",
  "Enquire about current availability",
  "Book a test ride with our team",
];

export const vehicles: Array<{
  id: string;
  name: string;
  category: VehicleCategory;
  tagline: string;
  image: string;
  highlights: string[];
  badge?: string;
  segment: string;
  engine: string;
  features: string[];
  cutout: string;
}> = [
  {
    id: "xtreme-160r-4v",
    name: "Xtreme 160R 4V",
    category: "Motorcycles",
    tagline: "Sharp, sporty and built to turn heads.",
    image: categoryInfo.Motorcycles.image,
    cutout: "/images/cutouts/motorcycle-side.webp",
    highlights: standardHighlights,
    segment: "Sport naked",
    engine: "163 cc · 4-valve",
    features: ["Muscular streetfighter styling", "Digital instrument cluster", "Full LED lighting", "Sporty, upright riding stance"],
    badge: "New",
  },
  {
    id: "xtreme-125r",
    name: "Xtreme 125R",
    category: "Motorcycles",
    tagline: "Street-fighter style for the daily ride.",
    image: categoryInfo.Motorcycles.image,
    cutout: "/images/cutouts/motorcycle-angle.webp",
    highlights: standardHighlights,
    segment: "Sporty commuter",
    engine: "125 cc",
    features: ["Sharp, sporty design", "Digital instrument cluster", "LED headlamp", "Made for everyday city riding"],
    badge: "Bestseller",
  },
  {
    id: "xpulse-210",
    name: "Xpulse 210",
    category: "Motorcycles",
    tagline: "Made for the road and everything beyond it.",
    image: categoryInfo.Motorcycles.image,
    cutout: "/images/cutouts/motorcycle-side.webp",
    highlights: standardHighlights,
    segment: "Adventure",
    engine: "210 cc",
    features: ["Long-travel suspension", "Built for on- and off-road", "Tall, commanding riding position", "Adventure-ready design"],
  },
  {
    id: "karizma-xmr",
    name: "Karizma XMR",
    category: "Motorcycles",
    tagline: "The legend, back with a full-faired edge.",
    image: categoryInfo.Motorcycles.image,
    cutout: "/images/cutouts/motorcycle-angle.webp",
    highlights: standardHighlights,
    segment: "Sport tourer",
    engine: "210 cc",
    features: ["Full-faired sporty design", "Digital instrument cluster", "Full LED lighting", "Comfortable for longer rides"],
  },
  {
    id: "splendor-plus-xtec-2",
    name: "Splendor+ XTEC 2.0",
    category: "Motorcycles",
    tagline: "India's favourite commuter, now smarter.",
    image: categoryInfo.Motorcycles.image,
    cutout: "/images/cutouts/motorcycle-side.webp",
    highlights: standardHighlights,
    segment: "Commuter",
    engine: "100 cc",
    features: ["Trusted Splendor reliability", "Digital meter with connectivity features", "Fuel-efficient everyday ride", "Low running costs"],
    badge: "Bestseller",
  },
  {
    id: "super-splendor-xtec",
    name: "Super Splendor XTEC",
    category: "Motorcycles",
    tagline: "A little more power for everyday journeys.",
    image: categoryInfo.Motorcycles.image,
    cutout: "/images/cutouts/motorcycle-angle.webp",
    highlights: standardHighlights,
    segment: "Commuter",
    engine: "125 cc",
    features: ["More power for daily rides", "Digital meter", "Comfortable for two", "Dependable Hero build"],
  },
  {
    id: "hf-deluxe",
    name: "HF Deluxe",
    category: "Motorcycles",
    tagline: "Simple, efficient and ready every morning.",
    image: categoryInfo.Motorcycles.image,
    cutout: "/images/cutouts/motorcycle-side.webp",
    highlights: standardHighlights,
    segment: "Entry commuter",
    engine: "100 cc",
    features: ["Simple and easy to ride", "Fuel-efficient", "Low maintenance", "Great first motorcycle"],
  },
  {
    id: "glamour-x",
    name: "Glamour X",
    category: "Motorcycles",
    tagline: "Style and smart features for the city.",
    image: categoryInfo.Motorcycles.image,
    cutout: "/images/cutouts/motorcycle-angle.webp",
    highlights: standardHighlights,
    segment: "Premium commuter",
    engine: "125 cc",
    features: ["Stylish modern design", "Smart digital features", "Comfortable city ride", "Smooth 125 cc engine"],
    badge: "New",
  },
  {
    id: "passion-plus",
    name: "Passion+",
    category: "Motorcycles",
    tagline: "A dependable everyday companion.",
    image: categoryInfo.Motorcycles.image,
    cutout: "/images/cutouts/motorcycle-side.webp",
    highlights: standardHighlights,
    segment: "Commuter",
    engine: "100 cc",
    features: ["Classic, clean styling", "Fuel-efficient", "Comfortable seating", "Dependable daily ride"],
  },
  {
    id: "destini-125",
    name: "Destini 125",
    category: "Scooters",
    tagline: "Premium comfort for family rides.",
    image: categoryInfo.Scooters.image,
    cutout: "/images/cutouts/scooter.webp",
    highlights: standardHighlights,
    segment: "Family scooter",
    engine: "125 cc",
    features: ["Premium styling", "Comfortable family seating", "Practical under-seat storage", "Smooth 125 cc performance"],
  },
  {
    id: "xoom-110",
    name: "Xoom 110",
    category: "Scooters",
    tagline: "Light, zippy and made for the city.",
    image: categoryInfo.Scooters.image,
    cutout: "/images/cutouts/scooter.webp",
    highlights: standardHighlights,
    segment: "City scooter",
    engine: "110 cc",
    features: ["Sporty, youthful design", "Light and easy to handle", "LED lighting", "Practical storage"],
  },
  {
    id: "xoom-125",
    name: "Xoom 125",
    category: "Scooters",
    tagline: "Sporty looks with extra punch.",
    image: categoryInfo.Scooters.image,
    cutout: "/images/cutouts/scooter.webp",
    highlights: standardHighlights,
    segment: "Sporty scooter",
    engine: "125 cc",
    features: ["Bold sporty styling", "Extra punch over 110 cc", "LED lighting", "Digital console"],
    badge: "New",
  },
  {
    id: "xoom-160",
    name: "Xoom 160",
    category: "Scooters",
    tagline: "A maxi-scooter built for bigger adventures.",
    image: categoryInfo.Scooters.image,
    cutout: "/images/cutouts/scooter.webp",
    highlights: standardHighlights,
    segment: "Maxi-scooter",
    engine: "160 cc",
    features: ["Maxi-scooter styling", "Most powerful Xoom", "Built for longer rides", "Commanding road presence"],
    badge: "New",
  },
  {
    id: "pleasure-plus-xtec",
    name: "Pleasure+ XTEC",
    category: "Scooters",
    tagline: "Easy, stylish and made for everyday ease.",
    image: categoryInfo.Scooters.image,
    cutout: "/images/cutouts/scooter.webp",
    highlights: standardHighlights,
    segment: "City scooter",
    engine: "110 cc",
    features: ["Light and easy to ride", "Stylish retro-modern look", "Digital meter", "Ideal for daily errands"],
  },
  {
    id: "vida-v2-plus",
    name: "Vida V2 Plus",
    category: "Electric",
    tagline: "Hero's electric ride for a quieter city.",
    image: categoryInfo.Electric.image,
    cutout: "/images/cutouts/electric-scooter.webp",
    highlights: standardHighlights,
    segment: "Electric scooter",
    engine: "Battery electric",
    features: ["Zero tailpipe emissions", "Quiet, smooth ride", "Low running costs", "Connected features"],
  },
];

export type VehicleRecord = (typeof vehicles)[number];

export function getVehicle(id: string) {
  return vehicles.find((vehicle) => vehicle.id === id);
}

export function getModelMeta(vehicle: VehicleRecord) {
  const title = `Hero ${vehicle.name} | Rakshitha Motors`;
  const description = `Explore the Hero ${vehicle.name} (${vehicle.segment}) at Rakshitha Motors. Check on-road price, estimate EMI and book a test ride.`;
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
  ];
}

export const buyingSteps = [
  { title: "Pick your Hero", description: "Browse motorcycles, scooters and Vida electric, or ask us what suits your ride." },
  { title: "Take a test ride", description: "Book a slot and feel the bike on the road before you decide." },
  { title: "Get your best deal", description: "On-road price, exchange value for your old vehicle and finance options in one conversation." },
  { title: "Ride home", description: "Paperwork, registration and delivery handled by our team." },
] as const;

export const homeFaqs = [
  { q: "Is Rakshitha Motors an authorized Hero dealer?", a: "Yes. Rakshitha Motors is an authorized Hero MotoCorp dealership for vehicle sales, service and genuine parts." },
  { q: "Can I exchange my old two-wheeler?", a: "Yes. Share your current vehicle's brand, model, year and kilometres on our Exchange page and our team will get back to you with next steps." },
  { q: "Do you offer pickup and drop for service?", a: "Yes, we offer a pickup and drop facility for service. Availability is confirmed for your area when you book." },
  { q: "Can I buy on EMI?", a: "Finance options are available. Use our EMI calculator for an estimate and talk to our team for current schemes and eligibility." },
  { q: "Do you use genuine Hero parts?", a: "Yes. Service is carried out with genuine Hero parts and accessories." },
] as const;

export const financeInfo = {
  documents: [
    "Identity proof (Aadhaar card, PAN card, passport or voter ID)",
    "Address proof (Aadhaar card, utility bill or rental agreement)",
    "Income proof (salary slips, bank statement or ITR)",
    "Passport-size photographs",
  ],
  steps: [
    { title: "Choose your model", description: "Pick the Hero you want and get the on-road price from us." },
    { title: "Share your details", description: "Tell us your preferred down payment and tenure." },
    { title: "Quick approval", description: "Our team helps you with the paperwork for approval." },
    { title: "Ride away", description: "Pay the down payment and take delivery of your Hero." },
  ],
  note: "EMI figures are estimates for planning only. Final loan amount, interest rate and tenure depend on the lender and your eligibility.",
} as const;

export const heroSlides = [
  {
    eyebrow: "Rakshitha Motors · Authorized Hero dealer",
    title: "Your next Hero starts here.",
    description: "Sales, service, genuine parts and exchange under one roof.",
    image: "/images/rakshitha-hero.webp",
    alt: "Black and red motorcycle outside a contemporary dealership",
    primary: { label: "Explore now", to: "/motorcycles" as SitePath },
    secondary: { label: "Book Service", to: "/services" as SitePath },
  },
  {
    eyebrow: "Scooters",
    title: "Made for the everyday city.",
    description: "Xoom, Destini and Pleasure+ — find the scooter that fits your day.",
    image: "/images/category-scooters.webp",
    alt: "Graphite scooter in a bright, minimal setting",
    primary: { label: "Explore scooters", to: "/scooters" as SitePath },
    secondary: { label: "Explore Electric", to: "/electric" as SitePath },
  },
  {
    eyebrow: "Vida electric",
    title: "Go electric with Vida.",
    description: "Quiet, smooth and low on running costs. Book a test ride today.",
    image: "/images/category-electric.webp",
    alt: "White electric scooter in a bright outdoor setting",
    primary: { label: "Explore Vida", to: "/electric" as SitePath },
    secondary: { label: "Book Service", to: "/services" as SitePath },
  },
] as const;

export const quickActions = [
  { label: "Buy a vehicle", detail: "Explore the Hero range", to: "/motorcycles" as SitePath, icon: "bike" },
  { label: "Book service", detail: "Keep your ride ready", to: "/services" as SitePath, icon: "wrench" },
  { label: "Genuine parts", detail: "Ask about parts & accessories", to: "/services" as SitePath, icon: "settings" },
  { label: "Exchange your bike", detail: "Tell us what you ride", to: "/exchange" as SitePath, icon: "repeat" },
  { label: "Pickup & drop", detail: "Arrange a service pickup", to: "/pickup-drop" as SitePath, icon: "map" },
] as const;

export const trustReasons = [
  { title: "Authorized Hero dealer", description: "A dedicated place to explore the full Hero range." },
  { title: "Genuine Hero parts", description: "Ask our team about genuine parts and accessories." },
  { title: "Trained technicians", description: "Service support from trained technicians." },
  { title: "Pickup & drop", description: "We collect your vehicle for service and bring it back, with availability confirmed for your area." },
] as const;

export const offerTicker = [
  "Authorized Hero MotoCorp Dealer",
  "Sales · Service · Genuine Parts",
  "Best value on exchange",
  "Pickup & drop for service",
  "Book a test ride today",
  "Vida electric now available",
] as const;

export const heroHighlights = [
  { value: "Sales", label: "New Hero bikes & scooters" },
  { value: "Service", label: "Trained Hero technicians" },
  { value: "Exchange", label: "Trade in your old ride" },
  { value: "Pickup", label: "& drop for service" },
] as const;

export const serviceDetails = [
  { title: "Periodic service", description: "Routine care to help keep your two-wheeler ready for the road.", icon: "calendar" },
  { title: "Repairs", description: "Tell us what needs attention and our service team can guide you.", icon: "wrench" },
  { title: "Genuine parts & accessories", description: "Ask about genuine Hero parts and riding accessories.", icon: "settings" },
  { title: "Insurance renewal", description: "Get in touch with our team about your renewal requirements.", icon: "shield" },
  { title: "Washing", description: "Request a wash along with your next visit.", icon: "sparkles" },
] as const;

export const pickupSteps = [
  { number: "01", title: "Book", description: "Share your details, vehicle and preferred pickup date." },
  { number: "02", title: "We pick up", description: "Our team will confirm pickup availability for your area." },
  { number: "03", title: "We deliver back", description: "After service, we coordinate the return with you." },
] as const;

export const testimonials = [
  { quote: "Your customer story could appear here.", author: "Customer story to be added" },
  { quote: "Share a little about your experience with Rakshitha Motors.", author: "Customer story to be added" },
  { quote: "We would love to hear about your ride and service experience.", author: "Customer story to be added" },
] as const;

export const galleryPlaceholders = [
  { title: "Showroom", description: "Add a photo of the showroom" },
  { title: "Our team", description: "Add a photo of the team" },
  { title: "Service bay", description: "Add a photo of the service centre" },
] as const;

export const pageCopy = {
  home: {
    quickEyebrow: "Here when you need us",
    quickActionsTitle: "How can we help you today?",
    discoverEyebrow: "Find your fit",
    discoverTitle: "Discover your ride",
    discoverDescription: "Explore the Hero range and find the right starting point for your next ride.",
    categories: ["Motorcycles", "Scooters", "Electric"] as VehicleCategory[],
    viewAll: "View all models",
    whyEyebrow: "The Rakshitha difference",
    whyTitle: "One place for every part of your ride.",
    exchangeEyebrow: "Your next ride is closer",
    exchangeTitle: "Ready for a change of ride?",
    exchangeDescription: "Tell us about your current two-wheeler and the Hero model you have in mind.",
    exchangeButton: "Explore exchange",
    reviewsEyebrow: "From our customers",
    reviewsTitle: "Good rides make good stories.",
    reviewsNote: "Customer stories will appear here once shared.",
    closingTitle: "Your next ride starts with a conversation.",
    closingButton: "Talk to our team",
    slideControls: "Choose a homepage highlight",
    slideLabel: "Show highlight",
  },
  catalog: {
    eyebrow: "The Hero range",
    testRide: "Test ride",
    enquire: "Enquire",
    viewDetails: "View details",
    detailTitle: "Highlights",
    testRideTitle: "Book a test ride",
    whatsappEnquiry: "Enquire on WhatsApp",
    exchangeLink: "Explore exchange",
    lineupTitle: "Explore the lineup",
    contactLink: "Talk to our team",
  },
  services: {
    eyebrow: "Care for every mile",
    title: "Service that keeps you moving.",
    intro: "From periodic care to repairs, book the support your two-wheeler needs.",
    servicesTitle: "Service & support",
    formEyebrow: "Make a booking",
    formTitle: "Book a service visit",
    formDescription: "Share a few details and our team will confirm your booking on a call or WhatsApp.",
    bookingLink: "Book this service",
    formNote: "We only use your details to contact you about this request.",
  },
  pickup: {
    eyebrow: "Convenience, at your door",
    title: "Pickup & drop, made simple.",
    intro: "Request a pickup for service and we’ll confirm the details with you.",
    stepsTitle: "Three simple steps",
    coverageTitle: "Check your area",
    coverageDescription: "Pickup availability depends on your location. Share your address and our team will confirm coverage.",
    formTitle: "Request pickup & drop",
    formDescription: "Tell us where and when you’d like your vehicle collected.",
    availabilityNote: "Our team will confirm pickup availability before arranging collection.",
  },
  exchange: {
    eyebrow: "Make room for a new ride",
    title: "Exchange your old two-wheeler for a new Hero.",
    intro: "Share your current vehicle details and the Hero model you’re considering. Our team will follow up about next steps.",
    pointsTitle: "A clear place to start",
    points: ["Tell us about your current bike", "Choose a Hero model you’re interested in", "Our team will discuss the next steps"] as string[],
    formTitle: "Start an exchange enquiry",
    formDescription: "Vehicle valuation and exchange terms will be discussed with the dealership team.",
  },
  about: {
    eyebrow: "About the dealership",
    title: "A team for every part of your ride.",
    intro: "Rakshitha Motors is an authorized Hero MotoCorp dealer for vehicle sales, service and genuine parts. We’re here to help you compare models, plan maintenance and explore your next ride.",
    valuesTitle: "Sales, service and genuine parts in one place.",
    galleryTitle: "A little more about us",
    galleryNote: "Dealership photos can be added here.",
    galleryEyebrow: "Inside the dealership",
    values: [
      { title: "Find your Hero", description: "Compare models and ask our team about availability, variants and test rides." },
      { title: "Care for your ride", description: "Arrange periodic service, repairs and genuine Hero parts." },
      { title: "Plan your next step", description: "Explore exchange, pickup and drop, and support for your next journey." },
    ],
  },
  contact: {
    eyebrow: "Get in touch",
    title: "We’re here to help.",
    intro: "Ask us about a Hero vehicle, book a service visit or get in touch with the dealership.",
    contactTitle: "Contact details",
    locationTitle: "Visit Rakshitha Motors",
    mapNote: "The exact showroom pin will be added when the address is confirmed.",
    hoursLabel: "Showroom hours",
    addressPending: "Dealership address to be added",
    cityPending: "City to be added",
    phonePending: "Dealership number to be added",
    hoursPending: "Showroom hours to be confirmed",
    messageTitle: "Send us an enquiry",
    messageDescription: "Send us a message and our team will call you back during showroom hours.",
    addressLabel: "Address",
    phoneLabel: "Phone & WhatsApp",
    emailLabel: "Email",
    mapTitle: "Rakshitha Motors map",
    formTitle: "What can we help you with?",
  },
  footer: {
    addressLabel: "Visit us",
    hoursLabel: "Showroom hours",
    contactLabel: "Get in touch",
    linksLabel: "Explore",
    socialLabel: "Follow along",
    addressPending: "Address to be added",
    phonePending: "Phone number to be added",
    hoursPending: "Hours to be confirmed",
    socialsPending: "Social profiles to be added",
  },
  form: {
    name: "Your name",
    mobile: "Mobile number",
    whatsappPending: "Your details are checked, but WhatsApp messages can’t be sent until the dealership number is added.",
    whatsappOpened: "WhatsApp opened with your enquiry details.",
    submitError: "Please check the highlighted fields.",
    required: "Required",
  },
  controls: {
    openMenu: "Open navigation",
    closeMenu: "Close navigation",
    previousSlide: "Previous slide",
    nextSlide: "Next slide",
    whatsappPending: "WhatsApp number to be added",
    backHome: "Back to home",
  },
  header: {
    testRide: "Book Test Ride",
  },
} as const;

const nameSchema = z.string().trim().min(2, "Enter your name").max(100, "Keep your name under 100 characters");
export const indianMobileSchema = z
  .string()
  .trim()
  .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number");
const choiceSchema = z.string().trim().min(1, "Choose an option").max(120);
const addressSchema = z.string().trim().min(5, "Enter your full address").max(250, "Keep your address under 250 characters");

export const leadSchemas = {
  testRide: z.object({ name: nameSchema, mobile: indianMobileSchema, vehicle: choiceSchema }),
  service: z.object({
    name: nameSchema,
    mobile: indianMobileSchema,
    service: choiceSchema,
    vehicle: z.string().trim().max(120),
    preferredDate: z.string().max(30),
  }),
  pickup: z.object({
    name: nameSchema,
    mobile: indianMobileSchema,
    vehicle: choiceSchema,
    address: addressSchema,
    preferredDate: z.string().max(30),
  }),
  exchange: z.object({
    name: nameSchema,
    mobile: indianMobileSchema,
    currentBrand: choiceSchema,
    currentModel: choiceSchema,
    year: z.string().trim().regex(/^(19|20)\d{2}$/, "Enter a four-digit year"),
    km: z.string().trim().regex(/^\d{1,6}$/, "Enter kilometres as a number"),
    interestedModel: choiceSchema,
  }),
  finance: z.object({
    name: nameSchema,
    mobile: indianMobileSchema,
    vehicle: choiceSchema,
    downPayment: z.string().trim().max(10),
  }),
  contact: z.object({
    name: nameSchema,
    mobile: indianMobileSchema,
    message: z.string().trim().min(5, "Enter a short message").max(1000, "Keep your message under 1,000 characters"),
  }),
} as const;

export type LeadFormKind = keyof typeof leadSchemas;
export type LeadFormValues = Record<string, string>;

export type LeadField = {
  name: string;
  label: string;
  type: "text" | "tel" | "number" | "date" | "select" | "textarea";
  placeholder?: string;
  required?: boolean;
  options?: string[];
  maxLength?: number;
  min?: number;
  max?: number;
};

const vehicleNames = vehicles.map((vehicle) => vehicle.name);

export const leadForms: Record<LeadFormKind, { title: string; button: string; fields: LeadField[] }> = {
  testRide: {
    title: "Test ride request",
    button: "Request a test ride",
    fields: [
      { name: "name", label: "Your name", type: "text", placeholder: "Full name", required: true, maxLength: 100 },
      { name: "mobile", label: "Mobile number", type: "tel", placeholder: "10-digit mobile number", required: true, maxLength: 10 },
      { name: "vehicle", label: "Model you’re interested in", type: "select", placeholder: "Select a Hero model", options: vehicleNames, required: true },
    ],
  },
  service: {
    title: "Service booking",
    button: "Book service",
    fields: [
      { name: "name", label: "Your name", type: "text", placeholder: "Full name", required: true, maxLength: 100 },
      { name: "mobile", label: "Mobile number", type: "tel", placeholder: "10-digit mobile number", required: true, maxLength: 10 },
      { name: "service", label: "Service required", type: "select", placeholder: "Choose a service", options: serviceDetails.map((service) => service.title), required: true },
      { name: "vehicle", label: "Vehicle model", type: "select", placeholder: "Select your model", options: vehicleNames },
      { name: "preferredDate", label: "Preferred date", type: "date" },
    ],
  },
  pickup: {
    title: "Pickup & drop request",
    button: "Request pickup & drop",
    fields: [
      { name: "name", label: "Your name", type: "text", placeholder: "Full name", required: true, maxLength: 100 },
      { name: "mobile", label: "Mobile number", type: "tel", placeholder: "10-digit mobile number", required: true, maxLength: 10 },
      { name: "vehicle", label: "Vehicle model", type: "select", placeholder: "Select your model", options: vehicleNames, required: true },
      { name: "address", label: "Pickup address", type: "textarea", placeholder: "House, street and area", required: true, maxLength: 250 },
      { name: "preferredDate", label: "Preferred date", type: "date" },
    ],
  },
  exchange: {
    title: "Exchange enquiry",
    button: "Check exchange options",
    fields: [
      { name: "name", label: "Your name", type: "text", placeholder: "Full name", required: true, maxLength: 100 },
      { name: "mobile", label: "Mobile number", type: "tel", placeholder: "10-digit mobile number", required: true, maxLength: 10 },
      { name: "currentBrand", label: "Current bike brand", type: "text", placeholder: "Brand", required: true, maxLength: 80 },
      { name: "currentModel", label: "Current bike model", type: "text", placeholder: "Model", required: true, maxLength: 100 },
      { name: "year", label: "Year", type: "number", placeholder: "e.g. 2021", required: true, min: 1900, max: 2099 },
      { name: "km", label: "Kilometres driven", type: "number", placeholder: "e.g. 18000", required: true, min: 0, max: 999999 },
      { name: "interestedModel", label: "Hero model you’re considering", type: "select", placeholder: "Select a model", options: vehicleNames, required: true },
    ],
  },
  finance: {
    title: "Finance enquiry",
    button: "Ask about finance",
    fields: [
      { name: "name", label: "Your name", type: "text", placeholder: "Full name", required: true, maxLength: 100 },
      { name: "mobile", label: "Mobile number", type: "tel", placeholder: "10-digit mobile number", required: true, maxLength: 10 },
      { name: "vehicle", label: "Model you want to finance", type: "select", placeholder: "Select a Hero model", options: vehicleNames, required: true },
      { name: "downPayment", label: "Down payment you have in mind (₹)", type: "number", placeholder: "e.g. 20000", min: 0, max: 9999999 },
    ],
  },
  contact: {
    title: "Contact request",
    button: "Send enquiry",
    fields: [
      { name: "name", label: "Your name", type: "text", placeholder: "Full name", required: true, maxLength: 100 },
      { name: "mobile", label: "Mobile number", type: "tel", placeholder: "10-digit mobile number", required: true, maxLength: 10 },
      { name: "message", label: "How can we help?", type: "textarea", placeholder: "Write your message", required: true, maxLength: 1000 },
    ],
  },
};