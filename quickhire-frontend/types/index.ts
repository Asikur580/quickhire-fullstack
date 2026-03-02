// ─── Core Domain Types ────────────────────────────────────────────────────────

export type JobType = "Full Time" | "Part Time" | "Contract" | "Remote" | "Internship";

export type Category =
  | "Design"
  | "Engineering"
  | "Marketing"
  | "Sales"
  | "Finance"
  | "Technology"
  | "Business"
  | "Human Resource";

export interface Job {
  id: number;
  title: string;
  company: string;
  company_color: string;
  location: string;
  category: Category;
  type: JobType;
  salary?: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  nice_to_have?: string[];
  is_featured: boolean;
  is_active: boolean;
  applications_count: number;
  created_at: string;
  updated_at: string;
}

export interface Application {
  id: number;
  job_id: number;
  name: string;
  email: string;
  resume_link: string;
  cover_note: string;
  created_at: string;
  job?: Pick<Job, "id" | "title" | "company" | "category" | "location" | "type">;
}

// ─── API Response Types ───────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}

// ─── Filter / UI State Types ──────────────────────────────────────────────────

export interface FilterState {
  search: string;
  category: Category | "All";
  location: string;
  type: string;
}

// ─── Form Types ───────────────────────────────────────────────────────────────

export interface ApplicationFormData {
  name: string;
  email: string;
  resume_link: string;
  cover_note: string;
}

export interface JobFormData {
  title: string;
  company: string;
  company_color: string;
  location: string;
  category: Category;
  type: JobType;
  salary: string;
  description: string;
  responsibilities: string;   // newline-separated in form, parsed to array on submit
  requirements: string;
  nice_to_have: string;
  is_featured: boolean;
}
