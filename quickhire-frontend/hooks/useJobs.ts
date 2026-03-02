"use client";

import { useState, useEffect, useCallback } from "react";
import { jobsApi, applicationsApi } from "@/lib/api";
import { Job, Application, FilterState, Category } from "@/types";

// ─── useJobs hook ─────────────────────────────────────────────────────────────

interface UseJobsOptions {
  filters?: Partial<FilterState>;
  page?: number;
  perPage?: number;
  autoFetch?: boolean;
}

export function useJobs({ filters, page = 1, perPage = 20, autoFetch = true }: UseJobsOptions = {}) {
  const [jobs, setJobs]           = useState<Job[]>([]);
  const [total, setTotal]         = useState(0);
  const [lastPage, setLastPage]   = useState(1);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await jobsApi.list(filters, page, perPage);
      setJobs(res.data);
      setTotal(res.meta.total);
      setLastPage(res.meta.last_page);
    } catch (err: unknown) {
      const msg = (err as { message?: string })?.message ?? "Failed to load jobs.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters), page, perPage]);

  useEffect(() => {
    if (autoFetch) fetch();
  }, [fetch, autoFetch]);

  return { jobs, total, lastPage, loading, error, refetch: fetch };
}

// ─── useFeaturedJobs hook ─────────────────────────────────────────────────────

export function useFeaturedJobs() {
  const [jobs, setJobs]       = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    jobsApi.featured()
      .then((res) => setJobs(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return { jobs, loading };
}

// ─── useCategoryCounts hook ───────────────────────────────────────────────────

export function useCategoryCounts() {
  const [counts, setCounts]   = useState<Partial<Record<Category, number>>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    jobsApi.categories()
      .then((res) => setCounts(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return { counts, loading };
}

// ─── useJob hook ──────────────────────────────────────────────────────────────

export function useJob(id: number | string) {
  const [job, setJob]           = useState<Job | null>(null);
  const [related, setRelated]   = useState<Job[]>([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    jobsApi.get(id)
      .then((res) => { setJob(res.data); setRelated(res.related); })
      .catch(() => setError("Job not found."))
      .finally(() => setLoading(false));
  }, [id]);

  return { job, related, loading, error };
}

// ─── useAdminJobs hook ────────────────────────────────────────────────────────

export function useAdminJobs() {
  const [jobs, setJobs]       = useState<Job[]>([]);
  const [total, setTotal]     = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await jobsApi.adminList();
      setJobs(res.data);
      setTotal(res.meta.total);
    } catch {
      setError("Failed to load job listings.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  const deleteJob = async (id: number) => {
    await jobsApi.delete(id);
    setJobs((prev) => prev.filter((j) => j.id !== id));
    setTotal((prev) => prev - 1);
  };

  const toggleActive = async (id: number) => {
    const res = await jobsApi.toggleActive(id);
    setJobs((prev) => prev.map((j) => (j.id === id ? res.data : j)));
  };

  return { jobs, total, loading, error, refetch: fetch, deleteJob, toggleActive };
}

// ─── useAdminApplications hook ────────────────────────────────────────────────

export function useAdminApplications(jobId?: number) {
  const [apps, setApps]       = useState<Application[]>([]);
  const [total, setTotal]     = useState(0);
  const [loading, setLoading] = useState(false);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const res = await applicationsApi.adminList(jobId);
      setApps(res.data);
      setTotal(res.meta.total);
    } catch {
      //
    } finally {
      setLoading(false);
    }
  }, [jobId]);

  useEffect(() => { fetch(); }, [fetch]);

  const deleteApp = async (id: number) => {
    await applicationsApi.delete(id);
    setApps((prev) => prev.filter((a) => a.id !== id));
    setTotal((p) => p - 1);
  };

  return { apps, total, loading, refetch: fetch, deleteApp };
}
