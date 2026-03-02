"use client";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, Clock, Briefcase, DollarSign, CheckCircle2, Star, Users, AlertCircle } from "lucide-react";
import { useJob } from "@/hooks/useJobs";
import ApplyForm from "@/components/jobs/ApplyForm";
import JobCard from "@/components/jobs/JobCard";
import { PageLoader } from "@/components/ui/index";
import { formatDate, getTypeColor, getCategoryColor, cn } from "@/lib/utils";

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const { job, related, loading, error } = useJob(params.id);

  if (loading) return <PageLoader />;

  if (error || !job) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <AlertCircle size={24} className="text-red-400" />
        </div>
        <h2 className="font-display text-xl font-bold text-gray-900 mb-2">Job not found</h2>
        <p className="text-gray-500 text-sm mb-6">This listing may have been removed or expired.</p>
        <Link href="/" className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white text-sm font-semibold rounded-xl hover:bg-primary-700 transition-colors">
          <ArrowLeft size={14} /> Back to jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      {/* Back */}
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 font-medium mb-5 sm:mb-8 group">
        <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
        Back to all jobs
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-8">
        {/* ─── Main content ─── */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-5">

          {/* Job header */}
          <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-6">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-md flex-shrink-0"
                style={{ backgroundColor: job.company_color }}>
                {job.company[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start flex-wrap gap-2 mb-1">
                  <h1 className="font-display text-xl sm:text-2xl font-bold text-gray-900 leading-tight flex-1">
                    {job.title}
                  </h1>
                  <span className={cn("text-xs px-2.5 py-1 rounded-full border font-medium flex-shrink-0", getTypeColor(job.type))}>
                    {job.type}
                  </span>
                </div>
                <p className="text-gray-600 font-medium text-sm sm:text-base">{job.company}</p>

                <div className="flex flex-wrap gap-2 sm:gap-4 mt-2 sm:mt-3">
                  <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-500">
                    <MapPin size={13} className="text-gray-400" />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-500">
                    <Clock size={13} className="text-gray-400" />
                    Posted {formatDate(job.created_at)}
                  </div>
                  {job.salary && (
                    <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-500">
                      <DollarSign size={13} className="text-gray-400" />
                      {job.salary}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mt-2 sm:mt-3">
                  <span className={cn("text-xs px-2.5 py-1 rounded-full font-medium", getCategoryColor(job.category))}>
                    {job.category}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-6">
            <h2 className="font-display text-base sm:text-lg font-bold text-gray-900 mb-3">About this role</h2>
            <p className="text-gray-600 text-sm leading-relaxed">{job.description}</p>
          </div>

          {/* Responsibilities */}
          <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-6">
            <h2 className="font-display text-base sm:text-lg font-bold text-gray-900 mb-3">What you'll do</h2>
            <ul className="space-y-3">
              {job.responsibilities.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={15} className="text-primary-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-600 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Requirements */}
          <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-6">
            <h2 className="font-display text-base sm:text-lg font-bold text-gray-900 mb-3">What we're looking for</h2>
            <ul className="space-y-3">
              {job.requirements.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Star size={13} className="text-amber-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-600 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Nice to have */}
          {job.nice_to_have && job.nice_to_have.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-6">
              <h2 className="font-display text-base sm:text-lg font-bold text-gray-900 mb-3">Nice to have</h2>
              <ul className="space-y-2.5">
                {job.nice_to_have.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-300 flex-shrink-0 mt-2" />
                    <span className="text-sm text-gray-500 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Related jobs */}
          {related.length > 0 && (
            <div>
              <h2 className="font-display text-xl font-bold text-gray-900 mb-4">Similar roles</h2>
              <div className="space-y-3">
                {related.map((j) => <JobCard key={j.id} job={j} variant="list" />)}
              </div>
            </div>
          )}
        </div>

        {/* ─── Sidebar ─── */}
        <div className="space-y-4 sm:space-y-5">

          {/* Quick apply CTA */}
          <div className="bg-primary-600 rounded-2xl p-5 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Users size={14} className="text-primary-200" />
              <span className="text-xs text-primary-200 font-medium">
                {job.applications_count} applicant{job.applications_count !== 1 ? "s" : ""} so far
              </span>
            </div>
            <h3 className="font-display font-bold text-lg mb-1">Ready to apply?</h3>
            <p className="text-primary-200 text-xs mb-4 leading-relaxed">
              Submit your application below. The hiring team reviews applications within 5 business days.
            </p>
            <a href="#apply-form"
              className="block text-center px-4 py-2.5 bg-white text-primary-700 text-sm font-bold rounded-xl hover:bg-primary-50 transition-colors">
              Apply Now ↓
            </a>
          </div>

          {/* Job overview */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-900 text-sm mb-4">Job overview</h3>
            <dl className="space-y-2.5">
              {[
                { icon: Briefcase, label: "Category", value: job.category },
                { icon: MapPin,    label: "Location",  value: job.location },
                { icon: Clock,     label: "Posted",    value: formatDate(job.created_at) },
                ...(job.salary ? [{ icon: DollarSign, label: "Salary", value: job.salary }] : []),
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3 py-0.5">
                  <div className="w-7 h-7 bg-gray-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon size={12} className="text-gray-400" />
                  </div>
                  <div>
                    <dt className="text-xs text-gray-400">{label}</dt>
                    <dd className="text-xs font-semibold text-gray-700">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {/* Apply form */}
          <div id="apply-form">
            <ApplyForm job={job} />
          </div>
        </div>
      </div>
    </div>
  );
}
