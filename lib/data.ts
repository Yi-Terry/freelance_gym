/**
 * Site content for the prototype.
 *
 * Everything the pages display lives here so it can later be swapped for a
 * CMS (Sanity, Contentful), a database, or a booking-system API
 * without touching the UI components.
 */

import type { StaticImageData } from "next/image";
import trainerPhoto from "@/public/images/john.png";

export const SITE = {
  name: "FORGE Fitness",
  shortName: "FORGE",
  tagline: "Personal training and small-group classes with John.",
  description:
    "Personal training and small-group strength, conditioning, boxing and mobility classes with coach John.",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/johnnygymss/" },
    { label: "TikTok", href: "#" },
    { label: "YouTube", href: "#" },
  ],
} as const;

/* -------------------------------------------------------------- Contact */

export const CONTACT = {
  phone: "516-582-5558",
  /** Placeholder — example.com is reserved, so test emails can't reach a real inbox. */
  email: "john@example.com",
  responseTime: "I usually reply within 24 hours.",
} as const;

/** "516-582-5558" → "tel:+15165825558" (US numbers). */
export const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, "")}`;
export const smsHref = (phone: string) => `sms:+1${phone.replace(/\D/g, "")}`;

/* -------------------------------------------------------------- Trainer */

export interface Trainer {
  name: string;
  firstName: string;
  role: string;
  photo: StaticImageData;
  /** Short intro for the home page. */
  intro: string;
  /** Full story for the About page — one string per paragraph. */
  bio: string[];
  quote: string;
  specialties: string[];
  certifications: string[];
  yearsCoaching: number;
}

export const TRAINER: Trainer = {
  name: "John",
  firstName: "John",
  role: "Personal Trainer & Strength Coach",
  photo: trainerPhoto,
  intro:
    "Former collegiate athlete with over 15 years of coaching experience. I help people get stronger, move better, and build habits that last — whether you're picking up a barbell for the first time or chasing a new PR.",
  bio: [
    "I started coaching in 2010 out of a 2,000 sq ft garage with a handful of barbells and a simple belief: everyone deserves coaching that actually works.",
    "Since then I've worked with thousands of clients — beginners, busy parents, competitive lifters, and athletes coming back from injury. Every program I write starts with where you are today, not where a template says you should be.",
    "Outside the gym you'll find me hiking, cooking way too much food, or nerding out over the latest strength research.",
  ],
  quote: "I don’t sell workouts. I build people who don’t quit.",
  specialties: ["Barbell strength", "Conditioning", "Mobility", "Beginner coaching"],
  certifications: ["CSCS", "USAW Level 2", "Precision Nutrition L1"],
  yearsCoaching: 15,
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
  spotsLeft: number;
}

type ClassRow = Omit<GymClass, "id">;

const CLASS_ROWS: ClassRow[] = [
  { day: "Mon", time: "06:00", durationMin: 45, name: "Barbell Strength", type: "strength", spotsLeft: 4 },
  { day: "Mon", time: "07:00", durationMin: 30, name: "HIIT Express", type: "cardio", spotsLeft: 10 },
  { day: "Mon", time: "12:00", durationMin: 45, name: "Lunch Lift", type: "strength", spotsLeft: 8 },
  { day: "Mon", time: "18:00", durationMin: 60, name: "Boxing Fundamentals", type: "boxing", spotsLeft: 2 },
  { day: "Mon", time: "19:30", durationMin: 60, name: "Mobility Flow", type: "mobility", spotsLeft: 12 },
  { day: "Tue", time: "06:00", durationMin: 45, name: "Engine Builder", type: "cardio", spotsLeft: 6 },
  { day: "Tue", time: "09:30", durationMin: 60, name: "Power Yoga", type: "mobility", spotsLeft: 15 },
  { day: "Tue", time: "17:30", durationMin: 60, name: "Olympic Lifting", type: "strength", spotsLeft: 3 },
  { day: "Tue", time: "18:30", durationMin: 45, name: "Bag Work", type: "boxing", spotsLeft: 9 },
  { day: "Wed", time: "06:00", durationMin: 45, name: "Barbell Strength", type: "strength", spotsLeft: 7 },
  { day: "Wed", time: "12:00", durationMin: 30, name: "HIIT Express", type: "cardio", spotsLeft: 1 },
  { day: "Wed", time: "18:00", durationMin: 60, name: "Mobility Flow", type: "mobility", spotsLeft: 11 },
  { day: "Thu", time: "06:00", durationMin: 45, name: "Engine Builder", type: "cardio", spotsLeft: 5 },
  { day: "Thu", time: "17:30", durationMin: 60, name: "Boxing Sparring", type: "boxing", spotsLeft: 4 },
  { day: "Thu", time: "19:00", durationMin: 60, name: "Hypertrophy Lab", type: "strength", spotsLeft: 10 },
  { day: "Fri", time: "06:00", durationMin: 45, name: "Barbell Strength", type: "strength", spotsLeft: 6 },
  { day: "Fri", time: "12:00", durationMin: 45, name: "Core & Conditioning", type: "cardio", spotsLeft: 9 },
  { day: "Fri", time: "17:00", durationMin: 60, name: "Friday Night Lights", type: "strength", spotsLeft: 2 },
  { day: "Sat", time: "08:00", durationMin: 60, name: "Team WOD", type: "cardio", spotsLeft: 14 },
  { day: "Sat", time: "10:00", durationMin: 60, name: "Boxing Fundamentals", type: "boxing", spotsLeft: 8 },
  { day: "Sun", time: "09:00", durationMin: 75, name: "Recovery Yoga", type: "mobility", spotsLeft: 16 },
  { day: "Sun", time: "11:00", durationMin: 60, name: "Open Gym Clinic", type: "strength", spotsLeft: 12 },
];

/** In production, replace with a fetch from the booking system. */
export const CLASSES: GymClass[] = CLASS_ROWS.map((c) => ({ ...c, id: `${c.day}-${c.time}` }));

/* -------------------------------------------------------------- Helpers */

export const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);

/** "18:30" → "6:30 PM". Fixed locale so server and client render the same. */
export const formatTime = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${suffix}`;
};

/** All classes in week order (Mon → Sun, then by time). */
export const weeklyClasses = () =>
  [...CLASSES].sort((a, b) => DAYS.indexOf(a.day) - DAYS.indexOf(b.day) || a.time.localeCompare(b.time));
