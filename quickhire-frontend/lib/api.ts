import {
  Job,
  Application,
  ApiResponse,
  PaginatedResponse,
  FilterState,
  ApplicationFormData,
  JobFormData,
  Category,
} from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

// ─── Generic fetch wrapper ────────────────────────────────────────────────────

async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${BASE_URL}${endpoint}`;

  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...options.headers,
    },
    ...options,
  });

  const json = await res.json();

  if (!res.ok) {
    // Throw with the server's error shape so callers can inspect .errors
    throw json;
  }

  return json as T;
}

// ─── Jobs API ─────────────────────────────────────────────────────────────────

export const jobsApi = {
  /** GET /api/jobs – list jobs with optional filters */
  list(filters?: Partial<FilterState>, page = 1, perPage = 20) {
    const params = new URLSearchParams();
    if (filters?.search)   params.set("search",   filters.search);
    if (filters?.category && filters.category !== "All")
                           params.set("category", filters.category);
    if (filters?.location) params.set("location", filters.location);
    if (filters?.type)     params.set("type",     filters.type);
    params.set("page",     String(page));
    params.set("per_page", String(perPage));

    const qs = params.toString();
    return apiFetch<PaginatedResponse<Job>>(`/jobs${qs ? `?${qs}` : ""}`);
  },

  /** GET /api/jobs/featured */
  featured() {
    return apiFetch<ApiResponse<Job[]>>("/jobs/featured");
  },

  /** GET /api/jobs/categories – category → count map */
  categories() {
    return apiFetch<ApiResponse<Record<Category, number>>>("/jobs/categories");
  },

  /** GET /api/jobs/:id */
  get(id: number | string) {
    return apiFetch<ApiResponse<Job> & { related: Job[] }>(`/jobs/${id}`);
  },

  // ─── Admin ────────────────────────────────────────────────────────────────

  /** GET /api/admin/jobs */
  adminList() {
    return apiFetch<PaginatedResponse<Job>>("/admin/jobs");
  },

  /** POST /api/admin/jobs */
  create(data: Omit<JobFormData, "responsibilities" | "requirements" | "nice_to_have"> & {
    responsibilities: string[];
    requirements: string[];
    nice_to_have: string[];
  }) {
    return apiFetch<ApiResponse<Job>>("/admin/jobs", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  /** PUT /api/admin/jobs/:id */
  update(id: number, data: Partial<Job>) {
    return apiFetch<ApiResponse<Job>>(`/admin/jobs/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  /** DELETE /api/admin/jobs/:id */
  delete(id: number) {
    return apiFetch<ApiResponse<null>>(`/admin/jobs/${id}`, {
      method: "DELETE",
    });
  },

  /** PATCH /api/admin/jobs/:id/toggle */
  toggleActive(id: number) {
    return apiFetch<ApiResponse<Job>>(`/admin/jobs/${id}/toggle`, {
      method: "PATCH",
    });
  },
};

// ─── Applications API ─────────────────────────────────────────────────────────

export const applicationsApi = {
  /** POST /api/applications */
  submit(jobId: number, data: ApplicationFormData) {
    return apiFetch<ApiResponse<Application>>("/applications", {
      method: "POST",
      body: JSON.stringify({ job_id: jobId, ...data }),
    });
  },

  /** GET /api/admin/applications */
  adminList(jobId?: number) {
    const qs = jobId ? `?job_id=${jobId}` : "";
    return apiFetch<PaginatedResponse<Application>>(`/admin/applications${qs}`);
  },

  /** DELETE /api/admin/applications/:id */
  delete(id: number) {
    return apiFetch<ApiResponse<null>>(`/admin/applications/${id}`, {
      method: "DELETE",
    });
  },
};
