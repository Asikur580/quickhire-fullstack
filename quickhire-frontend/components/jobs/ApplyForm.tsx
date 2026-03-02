"use client";
import { useState } from "react";
import { Send, CheckCircle, Loader2 } from "lucide-react";
import { Job, ApplicationFormData } from "@/types";
import { applicationsApi } from "@/lib/api";
import { cn } from "@/lib/utils";

interface ApplyFormProps { job: Job; }

const EMPTY: ApplicationFormData = { name: "", email: "", resume_link: "", cover_note: "" };

export default function ApplyForm({ job }: ApplyFormProps) {
  const [form, setForm]       = useState<ApplicationFormData>(EMPTY);
  const [errors, setErrors]   = useState<Partial<ApplicationFormData & { _root: string }>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);
    try {
      const res = await applicationsApi.submit(job.id, form);
      setSuccessMsg(res.message ?? "Application submitted successfully!");
      setSuccess(true);
    } catch (err: unknown) {
      const apiErr = err as { errors?: Record<string, string[]>; message?: string };
      if (apiErr.errors) {
        const flat: Record<string, string> = {};
        for (const [k, v] of Object.entries(apiErr.errors)) flat[k] = v[0];
        setErrors(flat as Partial<ApplicationFormData & { _root: string }>);
      } else {
        setErrors({ _root: apiErr.message ?? "Something went wrong. Please try again." });
      }
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center animate-fade-in">
        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={32} className="text-emerald-500" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Application Submitted!</h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-5">{successMsg}</p>
        <button onClick={() => { setSuccess(false); setForm(EMPTY); }}
          className="text-sm text-primary-600 hover:underline font-medium">
          Submit another application
        </button>
      </div>
    );
  }

  const field = (
    label: string,
    key: keyof ApplicationFormData,
    el: React.ReactNode
  ) => (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
        {label} <span className="text-red-400">*</span>
      </label>
      {el}
      {errors[key] && <p className="mt-1 text-xs text-red-500">{errors[key]}</p>}
    </div>
  );

  const inputCls = (key: keyof ApplicationFormData) =>
    cn("w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors",
      errors[key] ? "border-red-300 bg-red-50 focus:border-red-400" : "border-gray-200 bg-white focus:border-primary-400");

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-1">Apply for this position</h2>
      <p className="text-sm text-gray-500 mb-5">{job.title} · {job.company}</p>

      {errors._root && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600">
          {errors._root}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {field("Full Name", "name",
          <input type="text" className={inputCls("name")} placeholder="Jane Doe" value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} />
        )}
        {field("Email Address", "email",
          <input type="email" className={inputCls("email")} placeholder="jane@example.com" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
        )}
        {field("Resume / Portfolio URL", "resume_link",
          <>
            <input type="url" className={inputCls("resume_link")} placeholder="https://drive.google.com/..."
              value={form.resume_link} onChange={(e) => setForm({ ...form, resume_link: e.target.value })} />
            <p className="mt-1 text-xs text-gray-400">Link to your resume on Google Drive, Dropbox, or personal site</p>
          </>
        )}
        {field("Cover Note", "cover_note",
          <>
            <textarea className={cn(inputCls("cover_note"), "resize-none")} rows={5}
              placeholder="Tell us why you're excited about this role and what makes you a great fit..."
              value={form.cover_note} onChange={(e) => setForm({ ...form, cover_note: e.target.value })} />
            <div className="flex justify-between mt-1">
              <span />
              <span className="text-xs text-gray-400">{form.cover_note.length} / 5000</span>
            </div>
          </>
        )}

        <button type="submit" disabled={loading}
          className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-primary-600 text-white text-sm font-semibold rounded-xl hover:bg-primary-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-sm">
          {loading ? <><Loader2 size={16} className="animate-spin" />Submitting...</> : <><Send size={15} />Submit Application</>}
        </button>
      </form>
    </div>
  );
}
