"use client";
import { useState, useCallback, useEffect } from "react";
import { ArrowRight, Sparkles, TrendingUp, Users, Briefcase } from "lucide-react";
import Link from "next/link";
import JobCard from "@/components/jobs/JobCard";
import SearchFilterBar from "@/components/jobs/SearchFilterBar";
import CategoryFilter from "@/components/jobs/CategoryFilter";
import { JobListSkeleton, EmptyState, ErrorMessage } from "@/components/ui/index";
import { useJobs, useFeaturedJobs, useCategoryCounts } from "@/hooks/useJobs";
import { FilterState, Category } from "@/types";
import { CATEGORY_ICONS, cn } from "@/lib/utils";

const POPULAR_SEARCHES = ["UI Designer", "React Developer", "Marketing Manager", "Data Analyst"];
const COMPANIES = ["Vodafone", "Intel", "TESLA", "AMD", "Stripe", "HubSpot", "Canva"];

export default function HomePage() {
  const [filters, setFilters] = useState<FilterState>({
    search: "", category: "All", location: "", type: "",
  });
  const [view, setView] = useState<"grid" | "list">("grid");
  const [debouncedFilters, setDebouncedFilters] = useState(filters);

  // Debounce search input
  useEffect(() => {
    const t = setTimeout(() => setDebouncedFilters(filters), 350);
    return () => clearTimeout(t);
  }, [filters]);

  const { jobs, total, loading, error, refetch } = useJobs({ filters: debouncedFilters });
  const { jobs: featured }                       = useFeaturedJobs();
  const { counts }                               = useCategoryCounts();

  const handleCategoryClick = useCallback((cat: Category | "All") => {
    setFilters((f) => ({ ...f, category: cat }));
    document.getElementById("all-jobs")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div>
      {/* ─── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-800 via-primary-700 to-indigo-900 text-white">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-16 -left-16 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 text-xs text-primary-100 mb-4 sm:mb-6 backdrop-blur-sm">
              <Sparkles size={12} />
              <span>5,000+ jobs available right now</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              Discover more than{" "}
              <span className="text-cyan-400 relative">
                5000+ Jobs
                <svg className="absolute -bottom-1 sm:-bottom-2 left-0 w-full" viewBox="0 0 300 10" fill="none">
                  <path d="M0 5 Q75 10 150 5 Q225 0 300 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
                </svg>
              </span>
            </h1>

            <p className="text-primary-200 text-sm sm:text-lg leading-relaxed mb-5 sm:mb-7 max-w-lg">
              Great platform for job seekers searching for new career heights and passionate about startups.
            </p>

            {/* Search bar */}
            <div className="bg-white rounded-xl p-1.5 flex flex-col sm:flex-row gap-1.5 shadow-2xl mb-3 sm:mb-4">
              <div className="flex-1 flex items-center gap-2 px-3">
                <Briefcase size={16} className="text-gray-400 flex-shrink-0" />
                <input type="text" placeholder="Job title or keyword..."
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  onKeyDown={(e) => e.key === "Enter" && document.getElementById("all-jobs")?.scrollIntoView({ behavior: "smooth" })}
                  className="flex-1 text-sm text-gray-800 placeholder-gray-400 outline-none py-2 bg-transparent" />
              </div>
              <button
                onClick={() => document.getElementById("all-jobs")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center justify-center gap-2 px-6 py-2.5 bg-primary-600 text-white text-sm font-bold rounded-lg hover:bg-primary-700 transition-colors">
                Search my job
              </button>
            </div>

            {/* Popular tags */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-xs text-primary-300">Popular:</span>
              {POPULAR_SEARCHES.map((t) => (
                <button key={t} onClick={() => { setFilters((f) => ({ ...f, search: t })); document.getElementById("all-jobs")?.scrollIntoView({ behavior: "smooth" }); }}
                  className="text-xs text-primary-100 hover:text-white underline underline-offset-2 transition-colors">
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="relative bg-white/10 backdrop-blur-sm border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {[
                { icon: Briefcase,   value: "5,000+", label: "Job Listings" },
                { icon: Users,       value: "1,200+", label: "Companies Hiring" },
                { icon: TrendingUp,  value: "98%",    label: "Success Rate" },
                { icon: Sparkles,    value: "50k+",   label: "Job Seekers" },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon size={15} className="text-white" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-white text-base sm:text-lg leading-tight">{value}</div>
                    <div className="text-primary-300 text-xs">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Company logos ────────────────────────────────────────────── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider text-center mb-4">
            Companies we helped grow
          </p>
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-12 min-w-max sm:min-w-0 px-1">
              {COMPANIES.map((name) => (
                <span key={name} className="text-gray-300 font-bold text-base sm:text-lg tracking-tight font-display whitespace-nowrap">
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Explore by category ─────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="flex items-center justify-between mb-5 sm:mb-7">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-900">
              Explore by <span className="text-primary-600">category</span>
            </h2>
            <p className="text-gray-500 mt-0.5 text-xs sm:text-sm">Find jobs in the category that interests you</p>
          </div>
          <a href="#all-jobs" className="flex items-center gap-1 text-xs sm:text-sm font-semibold text-primary-600 whitespace-nowrap">
            Show all <ArrowRight size={13} />
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {(Object.entries(CATEGORY_ICONS) as [Category, string][]).map(([cat, icon]) => {
            const count    = counts[cat] ?? 0;
            const isActive = filters.category === cat;
            return (
              <button key={cat}
                onClick={() => handleCategoryClick(cat)}
                className={cn(
                  "group p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border text-left transition-all duration-200",
                  isActive
                    ? "bg-primary-600 border-primary-600 text-white shadow-lg"
                    : "bg-white border-gray-100 hover:border-primary-200 hover:shadow-md"
                )}>
                <div className="text-xl sm:text-2xl mb-2 sm:mb-3">{icon}</div>
                <div className={cn("font-semibold text-xs sm:text-sm mb-0.5", isActive ? "text-white" : "text-gray-900")}>
                  {cat}
                </div>
                <div className={cn("flex items-center gap-1 text-xs", isActive ? "text-primary-200" : "text-gray-400")}>
                  <span>{count} jobs</span>
                  <ArrowRight size={10} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ─── Featured jobs ────────────────────────────────────────────── */}
      {featured.length > 0 && (
        <section className="bg-white border-y border-gray-100 py-10 sm:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-5 sm:mb-7">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-900">
                Featured <span className="text-primary-600">jobs</span>
              </h2>
              <a href="#all-jobs" className="flex items-center gap-1 text-xs sm:text-sm font-semibold text-primary-600 whitespace-nowrap">
                Show all <ArrowRight size={13} />
              </a>
            </div>
            {/* Mobile: horizontal scroll */}
            <div className="sm:hidden -mx-4 px-4">
              <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide">
                {featured.map((job) => (
                  <div key={job.id} className="flex-shrink-0 w-72 snap-start">
                    <JobCard job={job} variant="grid" />
                  </div>
                ))}
              </div>
            </div>
            {/* Desktop: grid */}
            <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featured.map((job) => <JobCard key={job.id} job={job} variant="grid" />)}
            </div>
          </div>
        </section>
      )}

      {/* ─── CTA Banner ───────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="relative overflow-hidden bg-gradient-to-br from-primary-700 to-indigo-900 rounded-2xl sm:rounded-3xl p-6 sm:p-10 text-white">
          <div className="relative max-w-md">
            <h3 className="font-display text-2xl sm:text-3xl font-bold mb-2 sm:mb-3 leading-tight">
              Start posting jobs today
            </h3>
            <p className="text-primary-200 text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed">
              Start posting jobs for only $10. Reach thousands of talented candidates.
            </p>
            <Link href="/admin"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-white text-primary-700 font-bold text-sm rounded-xl hover:bg-primary-50 transition-colors">
              Sign Up For Free <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── All Jobs ─────────────────────────────────────────────────── */}
      <section id="all-jobs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <div className="flex items-center justify-between mb-5 sm:mb-7">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-900">
              Latest <span className="text-primary-600">jobs open</span>
            </h2>
            <p className="text-gray-500 mt-0.5 text-xs sm:text-sm">Browse all available positions</p>
          </div>
          <div className="flex items-center gap-1.5">
            {(["grid", "list"] as const).map((v) => (
              <button key={v} onClick={() => setView(v)}
                className={cn("p-2 rounded-lg transition-colors", view === v ? "bg-primary-50 text-primary-600" : "text-gray-400 hover:text-gray-600")}>
                {v === "grid" ? (
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                    <rect x="1" y="1" width="6" height="6" rx="1" fill="currentColor" />
                    <rect x="9" y="1" width="6" height="6" rx="1" fill="currentColor" />
                    <rect x="1" y="9" width="6" height="6" rx="1" fill="currentColor" />
                    <rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" />
                  </svg>
                ) : (
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                    <rect x="1" y="2" width="14" height="2" rx="1" fill="currentColor" />
                    <rect x="1" y="7" width="14" height="2" rx="1" fill="currentColor" />
                    <rect x="1" y="12" width="14" height="2" rx="1" fill="currentColor" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Category pills */}
        <div className="mb-4 -mx-4 sm:mx-0 px-4 sm:px-0 overflow-x-auto pb-1 scrollbar-hide">
          <div className="min-w-max sm:min-w-0">
            <CategoryFilter selected={filters.category} counts={counts}
              onChange={(cat) => setFilters((f) => ({ ...f, category: cat }))} />
          </div>
        </div>

        {/* Search bar */}
        <div className="mb-5 sm:mb-7">
          <SearchFilterBar filters={filters} onChange={setFilters} totalCount={total} />
        </div>

        {/* Results */}
        {error ? (
          <ErrorMessage message={error} onRetry={refetch} />
        ) : loading ? (
          <JobListSkeleton count={8} />
        ) : jobs.length === 0 ? (
          <EmptyState
            action={
              <button onClick={() => setFilters({ search: "", category: "All", location: "", type: "" })}
                className="px-5 py-2.5 bg-primary-600 text-white text-sm font-semibold rounded-xl hover:bg-primary-700 transition-colors">
                Clear all filters
              </button>
            }
          />
        ) : view === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {jobs.map((job) => <JobCard key={job.id} job={job} variant="grid" />)}
          </div>
        ) : (
          <div className="flex flex-col gap-2.5 sm:gap-3">
            {jobs.map((job) => <JobCard key={job.id} job={job} variant="list" />)}
          </div>
        )}
      </section>
    </div>
  );
}
