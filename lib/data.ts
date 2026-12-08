/**
 * Site content for the prototype.
 *
 * Everything the pages display lives here so it can later be swapped for a
 * CMS (Sanity, Contentful), a database, or the gym's booking-system API
 * without touching the UI components.
 */

export const SITE = {
  name: "FORGE Fitness",
  shortName: "FORGE",
  tagline: "Strength, conditioning, and community across three locations.",
  description:
    "FORGE Fitness — strength, conditioning and coached classes across three locations. Flexible 1-month, 6-month and 12-month memberships.",
  social: [
    { label: "Instagram", href: "#" },
    { label: "TikTok", href: "#" },
    { label: "YouTube", href: "#" },
  ],
} as const;

/* ---------------------------------------------------------------- Plans */

export type PlanId = "1-month" | "6-month" | "12-month";

export interface Plan {
  id: PlanId;
  name: string;
  blurb: string;
  monthlyPrice: number;
  billing: string;
  features: string[];
  featured?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "1-month",
    name: "1 Month",
    blurb: "Try us out. Perfect for getting started.",
    monthlyPrice: 59,
    billing: "Billed monthly · cancel anytime",
    features: ["Unlimited classes", "Open gym access", "Access to all locations", "Free intro session"],
  },
  {
    id: "6-month",
    name: "6 Months",
    blurb: "Commit to a real transformation.",
    monthlyPrice: 49,
    billing: "$294 billed every 6 months · save $60",
    features: ["Everything in 1 Month", "1 personal training session", "Body composition scan", "10% off merchandise"],
    featured: true,
  },
  {
    id: "12-month",
    name: "12 Months",
    blurb: "Best value for committed members.",
    monthlyPrice: 39,
    billing: "$468 billed yearly · save $240",
    features: ["Everything in 6 Months", "3 personal training sessions", "Free FORGE t-shirt", "2 guest passes per month"],
  },
];

export const isPlanId = (value: unknown): value is PlanId =>
  PLANS.some((p) => p.id === value);

/* ------------------------------------------------------------ Locations */

export interface Location {
  slug: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
  /** Used for the placeholder gradient until real photos exist. */
  accent: string;
}

export const LOCATIONS: Location[] = [
  { slug: "downtown", name: "Downtown", address: "120 Main St, Suite 100", hours: "Mon–Fri 5am–11pm · Sat–Sun 7am–8pm", phone: "(555) 555-0101", accent: "#2b3a10" },
  { slug: "riverside", name: "Riverside", address: "48 River Rd", hours: "Open 24/7 for members", phone: "(555) 555-0102", accent: "#10223a" },
  { slug: "northside", name: "Northside", address: "900 Oak Ave", hours: "Mon–Fri 5am–10pm · Sat–Sun 8am–6pm", phone: "(555) 555-0103", accent: "#3a1020" },
];

export const LOCATION_NAMES = LOCATIONS.map((l) => l.name);

/* ---------------------------------------------------------------- Owner */

export const OWNER = {
  name: "Alex Rivera",
  title: "Founder & Head Coach",
  bio: "Alex opened the first FORGE in 2015 out of a 2,000 sq ft garage with a handful of barbells and a simple belief: everyone deserves coaching that actually works. A former collegiate athlete with over 15 years of coaching experience, Alex has helped thousands of members get stronger, move better, and build habits that last.",
  quote: "We don’t sell memberships. We build people who don’t quit.",
  credentials: ["CSCS Certified", "USAW Level 2", "Precision Nutrition L1", "15+ years coaching"],
};

/* ------------------------------------------------------------- Products */

export interface Product {
  id: string;
  name: string;
  price: number;
  /** Placeholder visual until product photography exists. */
  emoji: string;
}

export const PRODUCTS: Product[] = [
  { id: "tee", name: "Classic Logo Tee", price: 28, emoji: "👕" },
  { id: "hoodie", name: "Heavyweight Hoodie", price: 58, emoji: "🧥" },
  { id: "bottle", name: "Steel Water Bottle", price: 24, emoji: "🥤" },
  { id: "duffel", name: "Training Duffel", price: 65, emoji: "🎒" },
];

/* ------------------------------------------------------------- Schedule */

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
export type Day = (typeof DAYS)[number];

export const CLASS_TYPES = {
  strength: "Strength",
  cardio: "Cardio / HIIT",
  mobility: "Mobility / Yoga",
  boxing: "Boxing",
} as const;
export type ClassType = keyof typeof CLASS_TYPES;

export interface GymClass {
  id: string;
  day: Day;
  /** 24h "HH:MM" */
  time: string;
  durationMin: number;
  name: string;
  type: ClassType;
  coach: string;
  location: string;
  spotsLeft: number;
}

type ClassRow = Omit<GymClass, "id">;

const CLASS_ROWS: ClassRow[] = [
  { day: "Mon", time: "06:00", durationMin: 45, name: "Barbell Strength", type: "strength", coach: "Alex R.", location: "Downtown", spotsLeft: 4 },
  { day: "Mon", time: "07:00", durationMin: 30, name: "HIIT Express", type: "cardio", coach: "Jordan K.", location: "Riverside", spotsLeft: 10 },
  { day: "Mon", time: "12:00", durationMin: 45, name: "Lunch Lift", type: "strength", coach: "Sam P.", location: "Northside", spotsLeft: 8 },
  { day: "Mon", time: "18:00", durationMin: 60, name: "Boxing Fundamentals", type: "boxing", coach: "Chris M.", location: "Downtown", spotsLeft: 2 },
  { day: "Mon", time: "19:30", durationMin: 60, name: "Mobility Flow", type: "mobility", coach: "Taylor B.", location: "Riverside", spotsLeft: 12 },
  { day: "Tue", time: "06:00", durationMin: 45, name: "Engine Builder", type: "cardio", coach: "Jordan K.", location: "Downtown", spotsLeft: 6 },
  { day: "Tue", time: "09:30", durationMin: 60, name: "Power Yoga", type: "mobility", coach: "Taylor B.", location: "Northside", spotsLeft: 15 },
  { day: "Tue", time: "17:30", durationMin: 60, name: "Olympic Lifting", type: "strength", coach: "Alex R.", location: "Downtown", spotsLeft: 3 },
  { day: "Tue", time: "18:30", durationMin: 45, name: "Bag Work", type: "boxing", coach: "Chris M.", location: "Riverside", spotsLeft: 9 },
  { day: "Wed", time: "06:00", durationMin: 45, name: "Barbell Strength", type: "strength", coach: "Sam P.", location: "Northside", spotsLeft: 7 },
  { day: "Wed", time: "12:00", durationMin: 30, name: "HIIT Express", type: "cardio", coach: "Jordan K.", location: "Downtown", spotsLeft: 1 },
  { day: "Wed", time: "18:00", durationMin: 60, name: "Mobility Flow", type: "mobility", coach: "Taylor B.", location: "Downtown", spotsLeft: 11 },
  { day: "Thu", time: "06:00", durationMin: 45, name: "Engine Builder", type: "cardio", coach: "Jordan K.", location: "Riverside", spotsLeft: 5 },
  { day: "Thu", time: "17:30", durationMin: 60, name: "Boxing Sparring", type: "boxing", coach: "Chris M.", location: "Downtown", spotsLeft: 4 },
  { day: "Thu", time: "19:00", durationMin: 60, name: "Hypertrophy Lab", type: "strength", coach: "Alex R.", location: "Northside", spotsLeft: 10 },
  { day: "Fri", time: "06:00", durationMin: 45, name: "Barbell Strength", type: "strength", coach: "Alex R.", location: "Downtown", spotsLeft: 6 },
  { day: "Fri", time: "12:00", durationMin: 45, name: "Core & Conditioning", type: "cardio", coach: "Sam P.", location: "Riverside", spotsLeft: 9 },
  { day: "Fri", time: "17:00", durationMin: 60, name: "Friday Night Lights", type: "strength", coach: "Alex R.", location: "Northside", spotsLeft: 2 },
  { day: "Sat", time: "08:00", durationMin: 60, name: "Team WOD", type: "cardio", coach: "Jordan K.", location: "Downtown", spotsLeft: 14 },
  { day: "Sat", time: "10:00", durationMin: 60, name: "Boxing Fundamentals", type: "boxing", coach: "Chris M.", location: "Northside", spotsLeft: 8 },
  { day: "Sun", time: "09:00", durationMin: 75, name: "Recovery Yoga", type: "mobility", coach: "Taylor B.", location: "Riverside", spotsLeft: 16 },
  { day: "Sun", time: "11:00", durationMin: 60, name: "Open Gym Clinic", type: "strength", coach: "Sam P.", location: "Downtown", spotsLeft: 12 },
];

/** In production, replace with a fetch from the booking system. */
export const CLASSES: GymClass[] = CLASS_ROWS.map((c) => ({ ...c, id: `${c.day}-${c.time}-${c.location}` }));

/* -------------------------------------------------------------- Helpers */

export const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);

/** "18:30" → "6:30 PM". Fixed locale so server and client render the same. */
export const formatTime = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${suffix}`;
};

export const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, "")}`;
export const mapsHref = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
