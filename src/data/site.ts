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
  { label: "Electric", to: "/electric" },
  { label: "Services", to: "/services" },
  { label: "Pickup & Drop", to: "/pickup-drop" },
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
}> = [
  {
    id: "xtreme-160r-4v",
    name: "Xtreme 160R 4V",
    category: "Motorcycles",
    tagline: "Sharp, sporty and built to turn heads.",
    image: categoryInfo.Motorcycles.image,
    highlights: standardHighlights,
    badge: "New",
  },
  {
    id: "xtreme-125r",
    name: "Xtreme 125R",
    category: "Motorcycles",
    tagline: "Street-fighter style for the daily ride.",
    image: categoryInfo.Motorcycles.image,
    highlights: standardHighlights,
    badge: "Bestseller",
  },
  {
    id: "xpulse-210",
    name: "Xpulse 210",
    category: "Motorcycles",
    tagline: "Made for the road and everything beyond it.",
    image: categoryInfo.Motorcycles.image,
    highlights: standardHighlights,
  },
  {
    id: "karizma-xmr",
    name: "Karizma XMR",
    category: "Motorcycles",
    tagline: "The legend, back with a full-faired edge.",
    image: categoryInfo.Motorcycles.image,
    highlights: standardHighlights,
  },
  {
    id: "splendor-plus-xtec-2",
    name: "Splendor+ XTEC 2.0",
    category: "Motorcycles",
    tagline: "India's favourite commuter, now smarter.",
    image: categoryInfo.Motorcycles.image,
    highlights: standardHighlights,
    badge: "Bestseller",
  },
  {
    id: "super-splendor-xtec",
    name: "Super Splendor XTEC",
    category: "Motorcycles",
    tagline: "A little more power for everyday journeys.",
    image: categoryInfo.Motorcycles.image,
    highlights: standardHighlights,
  },
  {
    id: "hf-deluxe",
    name: "HF Deluxe",
    category: "Motorcycles",
    tagline: "Simple, efficient and ready every morning.",
    image: categoryInfo.Motorcycles.image,
    highlights: standardHighlights,
  },
  {
    id: "glamour-x",
    name: "Glamour X",
    category: "Motorcycles",
    tagline: "Style and smart features for the city.",
    image: categoryInfo.Motorcycles.image,
    highlights: standardHighlights,
    badge: "New",
  },
  {
    id: "passion-plus",
    name: "Passion+",
    category: "Motorcycles",
    tagline: "A dependable everyday companion.",
    image: categoryInfo.Motorcycles.image,
    highlights: standardHighlights,
  },
  {
    id: "destini-125",
    name: "Destini 125",
    category: "Scooters",
    tagline: "Premium comfort for family rides.",
    image: categoryInfo.Scooters.image,
    highlights: standardHighlights,
  },
  {
    id: "xoom-110",
    name: "Xoom 110",
    category: "Scooters",
    tagline: "Light, zippy and made for the city.",
    image: categoryInfo.Scooters.image,
    highlights: standardHighlights,
  },
  {
    id: "xoom-125",
    name: "Xoom 125",
    category: "Scooters",
    tagline: "Sporty looks with extra punch.",
    image: categoryInfo.Scooters.image,
    highlights: standardHighlights,
    badge: "New",
  },
  {
    id: "xoom-160",
    name: "Xoom 160",
    category: "Scooters",
    tagline: "A maxi-scooter built for bigger adventures.",
    image: categoryInfo.Scooters.image,
    highlights: standardHighlights,
    badge: "New",
  },
  {
    id: "pleasure-plus-xtec",
    name: "Pleasure+ XTEC",
    category: "Scooters",
    tagline: "Easy, stylish and made for everyday ease.",
    image: categoryInfo.Scooters.image,
    highlights: standardHighlights,
  },
  {
    id: "vida-v2-plus",
    name: "Vida V2 Plus",
    category: "Electric",
    tagline: "Hero's electric ride for a quieter city.",
    image: categoryInfo.Electric.image,
    highlights: standardHighlights,
  },
];

export const heroSlides = [
  {
    eyebrow: "Authorized Hero MotoCorp Dealer",
    title: "Ride Hero. Ride Proud.",
    description:
      "Sales, service, genuine parts and exchange — your trusted Hero dealer, all in one place.",
    image: "/images/rakshitha-hero.webp",
    alt: "Black and red motorcycle outside a contemporary dealership",
    primary: { label: "Book Test Ride", to: "/motorcycles" as SitePath },
    secondary: { label: "Book Service", to: "/services" as SitePath },
  },
  {
    eyebrow: "Find your next ride",
    title: "A ride that feels like you.",
    description:
      "Compare motorcycles, scooters, and electric vehicles with a team ready to help.",
    image: "/images/category-scooters.webp",
    alt: "Graphite scooter in a bright, minimal setting",
    primary: { label: "Explore Scooters", to: "/scooters" as SitePath },
    secondary: { label: "Explore Electric", to: "/electric" as SitePath },
  },
  {
    eyebrow: "Care for every mile",
    title: "Service that keeps you moving.",
    description:
      "Book periodic service, repairs, genuine parts and pickup and drop with Rakshitha Motors.",
    image: "/images/category-electric.webp",
    alt: "White electric scooter in a bright outdoor setting",
    primary: { label: "Book Service", to: "/services" as SitePath },
    secondary: { label: "Pickup & Drop", to: "/pickup-drop" as SitePath },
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
    formDescription: "Share a few details and we’ll prepare a WhatsApp booking message for you.",
    bookingLink: "Book this service",
    formNote: "Your details stay in this browser until you choose to open WhatsApp.",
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
    messageDescription: "Your message will be prepared for WhatsApp.",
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