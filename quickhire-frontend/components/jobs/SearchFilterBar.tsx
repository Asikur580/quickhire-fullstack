"use client";
import { Search, MapPin, SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import { FilterState, Category } from "@/types";
import { CATEGORIES, LOCATIONS, JOB_TYPES, cn } from "@/lib/utils";

interface SearchFilterBarProps {
  filters: FilterState;
  onChange: (f: FilterState) => void;
  totalCount: number;
  filteredCount?: number;
}

export default function SearchFilterBar({ filters, onChange, totalCount, filteredCount }: SearchFilterBarProps) {
  const [showFilters, setShowFilters] = useState(false);

  const hasActive = filters.search || filters.category !== "All" || filters.location || filters.type;
  const clearAll  = () => onChange({ search: "", category: "All", location: "", type: "" });

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Main row */}
      <div className="flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-gray-100">

        {/* Search */}
        <div className="flex items-center gap-2 sm:gap-3 px-4 py-3 flex-1">
          <Search size={16} className="text-gray-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Job title or keyword..."
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            className="flex-1 text-sm text-gray-800 placeholder-gray-400 outline-none bg-transparent"
          />
          {filters.search && (
            <button onClick={() => onChange({ ...filters, search: "" })}>
              <X size={13} className="text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 sm:gap-3 px-4 py-3 sm:w-48">
          <MapPin size={15} className="text-gray-400 flex-shrink-0" />
          <select
            value={filters.location}
            onChange={(e) => onChange({ ...filters, location: e.target.value })}
            className="flex-1 text-sm text-gray-700 outline-none bg-transparent cursor-pointer"
          >
            <option value="">All Locations</option>
            {LOCATIONS.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 px-3 py-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors",
              showFilters || hasActive ? "bg-primary-50 text-primary-700" : "text-gray-600 hover:bg-gray-50"
            )}
          >
            <SlidersHorizontal size={14} />
            <span>Filters</span>
            {hasActive && <span className="w-1.5 h-1.5 rounded-full bg-primary-600" />}
          </button>
          <button className="flex-1 sm:flex-none px-4 py-2 bg-primary-600 text-white text-xs sm:text-sm font-semibold rounded-lg hover:bg-primary-700 transition-colors shadow-sm whitespace-nowrap">
            Search
          </button>
        </div>
      </div>

      {/* Expanded filters */}
      {showFilters && (
        <div className="border-t border-gray-100 px-4 py-4 animate-fade-in">
          <div className="flex flex-wrap gap-3 items-end">
            <div className="flex-1 min-w-36">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Category</label>
              <select
                value={filters.category}
                onChange={(e) => onChange({ ...filters, category: e.target.value as Category | "All" })}
                className="w-full text-sm text-gray-700 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-primary-400 bg-white"
              >
                <option value="All">All Categories</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="flex-1 min-w-36">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Job Type</label>
              <select
                value={filters.type}
                onChange={(e) => onChange({ ...filters, type: e.target.value })}
                className="w-full text-sm text-gray-700 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-primary-400 bg-white"
              >
                <option value="">All Types</option>
                {JOB_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            {hasActive && (
              <button onClick={clearAll}
                className="px-3 py-2 text-sm text-red-500 hover:text-red-700 font-medium flex items-center gap-1.5 hover:bg-red-50 rounded-lg transition-colors">
                <X size={13} /> Clear all
              </button>
            )}
          </div>
        </div>
      )}

      {/* Results row */}
      <div className="border-t border-gray-50 px-4 py-2.5 bg-gray-50/50 flex items-center justify-between">
        <p className="text-xs text-gray-500">
          Showing <span className="font-semibold text-gray-700">{filteredCount ?? totalCount}</span> of{" "}
          <span className="font-semibold text-gray-700">{totalCount}</span> jobs
        </p>
        {hasActive && (
          <button onClick={clearAll} className="text-xs text-primary-600 hover:underline font-medium">
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
