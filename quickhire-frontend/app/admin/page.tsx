"use client";
import { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Trash2,
  Eye,
  Briefcase,
  TrendingUp,
  Users,
  ToggleLeft,
  ToggleRight,
  X,
  Loader2,
  Send,
} from "lucide-react";
import { jobsApi } from "@/lib/api";
import { useAdminJobs, useAdminApplications } from "@/hooks/useJobs";
import { Job, JobFormData, Category } from "@/types";
import {
  formatDate,
  getTypeColor,
  getCategoryColor,
  CATEGORIES,
  LOCATIONS,
  JOB_TYPES,
  parseLines,
  cn,
} from "@/lib/utils";
import {
  Toast,
  ConfirmModal,
  PageLoader,
  ErrorMessage,
} from "@/components/ui/index";

// ─── Default form state ───────────────────────────────────────────────────────

const EMPTY_FORM: JobFormData = {
  title: "",
  company: "",
  company_color: "#4F46E5",
  location: "",
  category: "Engineering",
  type: "Full Time",
  salary: "",
  description: "",
  responsibilities: "",
  requirements: "",
  nice_to_have: "",
  is_featured: false,
};

// ─── Field helpers ───────────────────────────────────────────────────────────

const inputCls = (key: string, formErrors: Record<string, string>) =>
  cn(
    "w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-colors",
    formErrors[key]
      ? "border-red-300 bg-red-50"
      : "border-gray-200 bg-white focus:border-primary-400",
  );

const Field = ({
  label,
  required,
  children,
  error,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  error?: string;
}) => (
  <div>
    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">
      {label}
      {required && <span className="text-red-400 ml-0.5">*</span>}
    </label>
    {children}
    {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
  </div>
);

// ─── Admin page ───────────────────────────────────────────────────────────────

export default function AdminPage() {
  const { jobs, total, loading, error, refetch, deleteJob, toggleActive } =
    useAdminJobs();
  const {
    apps,
    total: appsTotal,
    loading: appsLoading,
  } = useAdminApplications();

  const [tab, setTab] = useState<"listings" | "add" | "applications">(
    "listings",
  );
  const [form, setForm] = useState<JobFormData>(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const showToast = (
    message: string,
    type: "success" | "error" = "success",
  ) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // ─── Submit new job ─────────────────────────────────────────────────────────

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});
    setSubmitting(true);
    try {
      await jobsApi.create({
        ...form,
        responsibilities: parseLines(form.responsibilities),
        requirements: parseLines(form.requirements),
        nice_to_have: parseLines(form.nice_to_have),
      });
      showToast(`"${form.title}" published successfully!`);
      setForm(EMPTY_FORM);
      setTab("listings");
      refetch();
    } catch (err: unknown) {
      const apiErr = err as {
        errors?: Record<string, string[]>;
        message?: string;
      };
      if (apiErr.errors) {
        const flat: Record<string, string> = {};
        for (const [k, v] of Object.entries(apiErr.errors)) flat[k] = v[0];
        setFormErrors(flat);
      } else {
        showToast(apiErr.message ?? "Failed to create job.", "error");
      }
    } finally {
      setSubmitting(false);
    }
  };

  // ─── Delete job ─────────────────────────────────────────────────────────────

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await deleteJob(deleteId);
      showToast("Job listing deleted.");
    } catch {
      showToast("Failed to delete job.", "error");
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  };

  // ─── Toggle active ───────────────────────────────────────────────────────────

  const handleToggle = async (job: Job) => {
    try {
      await toggleActive(job.id);
      showToast(
        `"${job.title}" ${job.is_active ? "deactivated" : "activated"}.`,
      );
    } catch {
      showToast("Failed to update status.", "error");
    }
  };

  // ─── Stats ───────────────────────────────────────────────────────────────────

  const activeCount = jobs.filter((j) => j.is_active).length;
  const featuredCount = jobs.filter((j) => j.is_featured).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Delete confirm */}
      {deleteId && (
        <ConfirmModal
          title="Delete job listing?"
          description="This will permanently delete the listing and all its applications. This action cannot be undone."
          confirmLabel="Delete"
          loading={deleting}
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-gray-900">
            Admin Dashboard
          </h1>
          <p className="text-gray-500 mt-1 text-xs sm:text-sm">
            Manage job listings and applications
          </p>
        </div>
        <button
          onClick={() => setTab("add")}
          className="flex items-center gap-2 px-5 py-3 bg-primary-600 text-white text-sm font-semibold rounded-xl hover:bg-primary-700 transition-colors shadow-sm self-start sm:self-auto"
        >
          <Plus size={16} /> Add New Job
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        {[
          {
            icon: Briefcase,
            label: "Total Jobs",
            value: total,
            color: "bg-primary-50 text-primary-600",
          },
          {
            icon: ToggleRight,
            label: "Active",
            value: activeCount,
            color: "bg-emerald-50 text-emerald-600",
          },
          {
            icon: TrendingUp,
            label: "Featured",
            value: featuredCount,
            color: "bg-amber-50 text-amber-600",
          },
          {
            icon: Users,
            label: "Applications",
            value: appsTotal,
            color: "bg-sky-50 text-sky-600",
          },
        ].map(({ icon: Icon, label, value, color }) => (
          <div
            key={label}
            className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-5"
          >
            <div
              className={cn(
                "w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center mb-3",
                color,
              )}
            >
              <Icon size={16} />
            </div>
            <div className="font-display text-xl sm:text-2xl font-bold text-gray-900">
              {value}
            </div>
            <div className="text-xs text-gray-500 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 w-fit mb-6 sm:mb-8 overflow-x-auto">
        {(["listings", "add", "applications"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap capitalize",
              tab === t
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700",
            )}
          >
            {t === "add"
              ? "Add New Job"
              : t === "listings"
                ? "All Listings"
                : "Applications"}
          </button>
        ))}
      </div>

      {/* ─── Listings tab ─── */}
      {tab === "listings" && (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="px-5 sm:px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900 text-sm sm:text-base">
              All Job Listings ({total})
            </h2>
          </div>

          {loading ? (
            <PageLoader />
          ) : error ? (
            <ErrorMessage message={error} onRetry={refetch} />
          ) : (
            <div className="divide-y divide-gray-50">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="flex items-center gap-3 sm:gap-4 px-4 sm:px-6 py-4 hover:bg-gray-50/50 transition-colors"
                >
                  <div
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                    style={{ backgroundColor: job.company_color }}
                  >
                    {job.company[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={cn(
                          "font-semibold text-xs sm:text-sm truncate",
                          !job.is_active && "text-gray-400 line-through",
                        )}
                      >
                        {job.title}
                      </span>
                      {job.is_featured && (
                        <span className="text-xs bg-amber-50 text-amber-600 border border-amber-200 px-2 py-0.5 rounded-full font-medium hidden sm:inline">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5 truncate">
                      {job.company} · {job.location} ·{" "}
                      {formatDate(job.created_at)}
                    </p>
                    {/* Mobile badges */}
                    <div className="flex items-center gap-2 mt-1 sm:hidden">
                      <span
                        className={cn(
                          "text-xs px-2 py-0.5 rounded-full border font-medium",
                          getTypeColor(job.type),
                        )}
                      >
                        {job.type}
                      </span>
                      <span
                        className={cn(
                          "text-xs px-2 py-0.5 rounded-full font-medium",
                          getCategoryColor(job.category),
                        )}
                      >
                        {job.category}
                      </span>
                    </div>
                  </div>

                  {/* Desktop badges */}
                  <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
                    <span
                      className={cn(
                        "text-xs px-2.5 py-1 rounded-full border font-medium",
                        getTypeColor(job.type),
                      )}
                    >
                      {job.type}
                    </span>
                    <span
                      className={cn(
                        "text-xs px-2.5 py-1 rounded-full font-medium",
                        getCategoryColor(job.category),
                      )}
                    >
                      {job.category}
                    </span>
                    <span
                      className={cn(
                        "text-xs px-2 py-0.5 rounded-full font-medium",
                        job.is_active
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-gray-100 text-gray-400",
                      )}
                    >
                      {job.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() => handleToggle(job)}
                      title={job.is_active ? "Deactivate" : "Activate"}
                      className="p-2 rounded-lg text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
                    >
                      {job.is_active ? (
                        <ToggleRight size={16} />
                      ) : (
                        <ToggleLeft size={16} />
                      )}
                    </button>
                    <Link
                      href={`/jobs/${job.id}`}
                      title="View"
                      className="p-2 rounded-lg text-gray-400 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                    >
                      <Eye size={15} />
                    </Link>
                    <button
                      onClick={() => setDeleteId(job.id)}
                      title="Delete"
                      className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
              {jobs.length === 0 && (
                <div className="py-16 text-center text-gray-400 text-sm">
                  <Briefcase size={28} className="mx-auto mb-3 opacity-30" />
                  No job listings yet. Add one above.
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ─── Add Job tab ─── */}
      {tab === "add" && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-xl font-bold text-gray-900">
              Add New Job Listing
            </h2>
            <button
              onClick={() => setTab("listings")}
              className="p-2 rounded-lg text-gray-400 hover:bg-gray-100 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <Field label="Job Title" required error={formErrors.title}>
                <input
                  type="text"
                  className={inputCls("title", formErrors)}
                  placeholder="e.g. Senior React Developer"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </Field>

              <Field label="Company" required error={formErrors.company}>
                <input
                  type="text"
                  className={inputCls("company", formErrors)}
                  placeholder="e.g. Stripe"
                  value={form.company}
                  onChange={(e) =>
                    setForm({ ...form, company: e.target.value })
                  }
                />
              </Field>

              <Field label="Location" required error={formErrors.location}>
                <select
                  className={inputCls("location", formErrors)}
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                >
                  <option value="">Select location...</option>
                  {LOCATIONS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Category" required error={formErrors.category}>
                <select
                  className={inputCls("category", formErrors)}
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value as Category })
                  }
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Job Type" required error={formErrors.type}>
                <select
                  className={inputCls("type", formErrors)}
                  value={form.type}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      type: e.target.value as JobFormData["type"],
                    })
                  }
                >
                  {JOB_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Salary Range" error={formErrors.salary}>
                <input
                  type="text"
                  className={inputCls("salary", formErrors)}
                  placeholder="e.g. $90k - $120k"
                  value={form.salary}
                  onChange={(e) => setForm({ ...form, salary: e.target.value })}
                />
              </Field>

              {/* Company color + preview */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">
                  Company Color
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={form.company_color}
                    onChange={(e) =>
                      setForm({ ...form, company_color: e.target.value })
                    }
                    className="w-12 h-10 rounded-lg border border-gray-200 cursor-pointer p-1"
                  />
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: form.company_color }}
                  >
                    {form.company?.[0] || "A"}
                  </div>
                  <span className="text-xs text-gray-400 font-mono">
                    {form.company_color}
                  </span>
                </div>
              </div>

              {/* Featured toggle */}
              <div className="flex items-center gap-3 pt-5">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.is_featured}
                    onChange={(e) =>
                      setForm({ ...form, is_featured: e.target.checked })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-10 h-6 bg-gray-200 rounded-full peer peer-checked:bg-primary-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-4" />
                </label>
                <span className="text-sm font-medium text-gray-700">
                  Mark as Featured
                </span>
              </div>
            </div>

            {/* Text areas */}
            <div className="mt-4 sm:mt-5 space-y-4">
              <Field
                label="Job Description"
                required
                error={formErrors.description}
              >
                <textarea
                  className={inputCls("description", formErrors)}
                  rows={4}
                  value={form.description}
                  placeholder="Describe the role, the team, and the opportunity..."
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
              </Field>

              <Field
                label="Responsibilities"
                required
                error={formErrors.responsibilities}
              >
                <>
                  <textarea
                    className={inputCls("responsibilities", formErrors)}
                    rows={5}
                    value={form.responsibilities}
                    placeholder={
                      "One per line:\nLead design projects from concept to launch\nConduct user research..."
                    }
                    onChange={(e) =>
                      setForm({ ...form, responsibilities: e.target.value })
                    }
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    Enter one responsibility per line
                  </p>
                </>
              </Field>

              <Field
                label="Requirements"
                required
                error={formErrors.requirements}
              >
                <>
                  <textarea
                    className={inputCls("requirements", formErrors)}
                    rows={5}
                    value={form.requirements}
                    placeholder={
                      "One per line:\n5+ years of experience\nStrong portfolio..."
                    }
                    onChange={(e) =>
                      setForm({ ...form, requirements: e.target.value })
                    }
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    Enter one requirement per line
                  </p>
                </>
              </Field>

              <Field
                label="Nice to Have (optional)"
                error={formErrors.nice_to_have}
              >
                <textarea
                  className={inputCls("nice_to_have", formErrors)}
                  rows={3}
                  value={form.nice_to_have}
                  placeholder={
                    "One per line (optional):\nExperience with motion design\nFamiliarity with front-end development"
                  }
                  onChange={(e) =>
                    setForm({ ...form, nice_to_have: e.target.value })
                  }
                />
              </Field>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-gray-100">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 sm:flex-none px-8 py-3 bg-primary-600 text-white text-sm font-bold rounded-xl hover:bg-primary-700 disabled:opacity-60 transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    Publishing...
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Publish Listing
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setForm(EMPTY_FORM);
                  setFormErrors({});
                  setTab("listings");
                }}
                className="flex-1 sm:flex-none px-6 py-3 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ─── Applications tab ─── */}
      {tab === "applications" && (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="px-5 sm:px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900 text-sm sm:text-base">
              All Applications ({appsTotal})
            </h2>
          </div>
          {appsLoading ? (
            <PageLoader />
          ) : (
            <div className="divide-y divide-gray-50">
              {apps.map((app) => (
                <div
                  key={app.id}
                  className="px-4 sm:px-6 py-4 hover:bg-gray-50/50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="font-semibold text-sm text-gray-900">
                          {app.name}
                        </span>
                        <span className="text-xs text-gray-400">
                          {app.email}
                        </span>
                      </div>
                      {app.job && (
                        <p className="text-xs text-gray-500 mb-2">
                          Applied to:{" "}
                          <Link
                            href={`/jobs/${app.job.id}`}
                            className="text-primary-600 hover:underline font-medium"
                          >
                            {app.job.title}
                          </Link>{" "}
                          at {app.job.company}
                        </p>
                      )}
                      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                        {app.cover_note}
                      </p>
                    </div>
                    <div className="flex-shrink-0 text-right">
                      <p className="text-xs text-gray-400 mb-2">
                        {formatDate(app.created_at)}
                      </p>
                      <a
                        href={app.resume_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary-600 hover:underline font-medium block"
                      >
                        View Resume ↗
                      </a>
                    </div>
                  </div>
                </div>
              ))}
              {apps.length === 0 && (
                <div className="py-16 text-center text-gray-400 text-sm">
                  <Users size={28} className="mx-auto mb-3 opacity-30" />
                  No applications received yet.
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
