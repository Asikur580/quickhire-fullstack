"use client";
import { Category } from "@/types";
import { CATEGORIES, CATEGORY_ICONS, cn } from "@/lib/utils";

interface CategoryFilterProps {
  selected: Category | "All";
  counts?: Partial<Record<Category, number>>;
  onChange: (cat: Category | "All") => void;
}

export default function CategoryFilter({ selected, counts, onChange }: CategoryFilterProps) {
  const total = counts ? Object.values(counts).reduce((a, b) => (a || 0) + (b || 0), 0) : 0;

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange("All")}
        className={cn(
          "px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-medium transition-all whitespace-nowrap",
          selected === "All"
            ? "bg-primary-600 text-white shadow-md shadow-primary-100"
            : "bg-white text-gray-600 border border-gray-200 hover:border-primary-300 hover:text-primary-600"
        )}
      >
        All Jobs {counts && <span className={cn("ml-1.5 text-xs", selected === "All" ? "text-primary-200" : "text-gray-400")}>{total}</span>}
      </button>

      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={cn(
            "px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center gap-1 sm:gap-1.5 whitespace-nowrap",
            selected === cat
              ? "bg-primary-600 text-white shadow-md shadow-primary-100"
              : "bg-white text-gray-600 border border-gray-200 hover:border-primary-300 hover:text-primary-600"
          )}
        >
          <span className="text-sm">{CATEGORY_ICONS[cat]}</span>
          <span>{cat}</span>
          {counts && counts[cat] !== undefined && (
            <span className={cn("text-xs", selected === cat ? "text-primary-200" : "text-gray-400")}>{counts[cat]}</span>
          )}
        </button>
      ))}
    </div>
  );
}
