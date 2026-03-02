import { type ClassValue, clsx } from "clsx";
import { Category } from "@/types";

// ─── cn utility ───────────────────────────────────────────────────────────────
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

// ─── Constants ────────────────────────────────────────────────────────────────

export const CATEGORIES: Category[] = [
  "Design", "Engineering", "Marketing", "Sales",
  "Finance", "Technology", "Business", "Human Resource",
];

export const CATEGORY_ICONS: Record<Category, string> = {
  Design: "🎨",
  Engineering: "⚙️",
  Marketing: "📣",
  Sales: "💼",
  Finance: "💰",
  Technology: "💻",
  Business: "🏢",
  "Human Resource": "👥",
};

export const LOCATIONS = [
  "Remote",
  "New York, US",
  "San Francisco, US",
  "London, UK",
  "Berlin, Germany",
  "Paris, France",
  "Toronto, Canada",
  "Madrid, Spain",
  "Manchester, UK",
  "Amsterdam, Netherlands",
  "San Diego, US",
  "Ontario, Canada",
  "Marseille, France",
  "Lucern, Switzerland",
];

export const JOB_TYPES = [
  "Full Time", "Part Time", "Contract", "Remote", "Internship",
];

// ─── Formatting ───────────────────────────────────────────────────────────────

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now  = new Date();
  const diff = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
  if (diff === 0)  return "Today";
  if (diff === 1)  return "Yesterday";
  if (diff < 7)   return `${diff} days ago`;
  if (diff < 30)  return `${Math.floor(diff / 7)} weeks ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

// ─── Style helpers ────────────────────────────────────────────────────────────

export function getTypeColor(type: string): string {
  const map: Record<string, string> = {
    "Full Time":  "bg-indigo-50 text-indigo-700 border-indigo-200",
    "Part Time":  "bg-amber-50 text-amber-700 border-amber-200",
    Contract:     "bg-emerald-50 text-emerald-700 border-emerald-200",
    Remote:       "bg-sky-50 text-sky-700 border-sky-200",
    Internship:   "bg-pink-50 text-pink-700 border-pink-200",
  };
  return map[type] ?? "bg-gray-50 text-gray-700 border-gray-200";
}

export function getCategoryColor(category: string): string {
  const map: Record<string, string> = {
    Design:          "bg-purple-50 text-purple-700",
    Engineering:     "bg-blue-50 text-blue-700",
    Marketing:       "bg-orange-50 text-orange-700",
    Sales:           "bg-green-50 text-green-700",
    Finance:         "bg-yellow-50 text-yellow-700",
    Technology:      "bg-cyan-50 text-cyan-700",
    Business:        "bg-indigo-50 text-indigo-700",
    "Human Resource":"bg-rose-50 text-rose-700",
  };
  return map[category] ?? "bg-gray-50 text-gray-700";
}

// ─── Parse newline-separated text into array ──────────────────────────────────
export function parseLines(text: string): string[] {
  return text.split("\n").map((l) => l.trim()).filter(Boolean);
}
