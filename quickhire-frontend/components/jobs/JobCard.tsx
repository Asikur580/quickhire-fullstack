import Link from "next/link";
import { MapPin, Clock, ArrowRight } from "lucide-react";
import { Job } from "@/types";
import { formatDate, getTypeColor, getCategoryColor, cn } from "@/lib/utils";

interface JobCardProps {
  job: Job;
  variant?: "grid" | "list";
}

function CompanyAvatar({ job, size = "md" }: { job: Job; size?: "sm" | "md" | "lg" }) {
  const s = { sm: "w-10 h-10 text-sm", md: "w-12 h-12 text-base", lg: "w-14 h-14 sm:w-16 sm:h-16 text-xl sm:text-2xl" }[size];
  return (
    <div
      className={cn("rounded-xl flex items-center justify-center text-white font-bold shadow-sm flex-shrink-0", s)}
      style={{ backgroundColor: job.company_color }}
    >
      {job.company[0]}
    </div>
  );
}

export { CompanyAvatar };

export default function JobCard({ job, variant = "grid" }: JobCardProps) {
  if (variant === "list") {
    return (
      <Link href={`/jobs/${job.id}`}
        className="flex items-center gap-3 sm:gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:border-primary-200 hover:shadow-md transition-all group">
        <CompanyAvatar job={job} size="sm" />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors text-sm leading-snug truncate">
                {job.title}
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">{job.company} · {job.location}</p>
            </div>
            <span className={cn("text-xs px-2.5 py-1 rounded-full border font-medium flex-shrink-0", getTypeColor(job.type))}>
              {job.type}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", getCategoryColor(job.category))}>
              {job.category}
            </span>
            {job.salary && <span className="text-xs text-gray-500 font-medium">{job.salary}</span>}
            <span className="text-xs text-gray-400 ml-auto">{formatDate(job.created_at)}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/jobs/${job.id}`}
      className="group flex flex-col bg-white rounded-2xl border border-gray-100 p-5 hover:border-primary-200 hover:shadow-lg transition-all duration-200 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <CompanyAvatar job={job} />
        <span className={cn("text-xs px-2.5 py-1 rounded-full border font-medium", getTypeColor(job.type))}>
          {job.type}
        </span>
      </div>

      <h3 className="font-semibold text-gray-900 text-base group-hover:text-primary-600 transition-colors mb-1 leading-snug">
        {job.title}
      </h3>
      <p className="text-sm text-gray-500 mb-2 font-medium">{job.company}</p>

      <div className="flex items-center gap-1 text-xs text-gray-400 mb-3">
        <MapPin size={11} className="flex-shrink-0" />
        <span className="truncate">{job.location}</span>
      </div>

      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 flex-1 mb-4">
        {job.description}
      </p>

      <div className="flex items-center justify-between pt-3 border-t border-gray-50">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", getCategoryColor(job.category))}>
            {job.category}
          </span>
          {job.salary && <span className="text-xs text-gray-500 font-semibold">{job.salary}</span>}
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-400">
          <Clock size={10} />
          <span>{formatDate(job.created_at)}</span>
        </div>
      </div>

      <div className="flex justify-end mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="flex items-center gap-1 text-xs font-semibold text-primary-600">
          View details <ArrowRight size={11} />
        </span>
      </div>
    </Link>
  );
}
