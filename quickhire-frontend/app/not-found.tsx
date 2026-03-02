import Link from "next/link";
import { ArrowLeft, Briefcase } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="w-20 h-20 bg-primary-50 rounded-2xl flex items-center justify-center mb-6">
        <Briefcase size={32} className="text-primary-400" />
      </div>
      <h1 className="font-display text-5xl font-bold text-gray-900 mb-3">404</h1>
      <h2 className="font-display text-xl font-semibold text-gray-700 mb-2">Page not found</h2>
      <p className="text-gray-500 text-sm max-w-xs leading-relaxed mb-8">
        The job listing you're looking for doesn't exist or may have been removed.
      </p>
      <Link href="/"
        className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white text-sm font-semibold rounded-xl hover:bg-primary-700 transition-colors">
        <ArrowLeft size={14} /> Back to all jobs
      </Link>
    </div>
  );
}
