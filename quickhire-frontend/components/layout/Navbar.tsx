"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/",      label: "Find Jobs" },
  { href: "/admin", label: "Admin" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Briefcase size={16} className="text-white" />
            </div>
            <span className="font-display font-bold text-xl text-gray-900 tracking-tight">
              Quick<span className="text-primary-600">Hire</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                  pathname === href
                    ? "bg-primary-50 text-primary-700"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/admin" className="px-4 py-2 text-sm font-semibold text-primary-600 border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors">
              Post a Job
            </Link>
            <Link href="/" className="px-4 py-2 text-sm font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors shadow-sm">
              Sign Up
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-2 animate-fade-in">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={cn(
                "block px-4 py-2.5 rounded-lg text-sm font-medium",
                pathname === href ? "bg-primary-50 text-primary-700" : "text-gray-600 hover:bg-gray-50"
              )}
            >
              {label}
            </Link>
          ))}
          <div className="pt-2 border-t border-gray-100 space-y-2">
            <Link href="/admin" onClick={() => setOpen(false)}
              className="block text-center px-4 py-2.5 text-sm font-semibold text-primary-600 border border-primary-200 rounded-lg">
              Post a Job
            </Link>
            <Link href="/" onClick={() => setOpen(false)}
              className="block text-center px-4 py-2.5 text-sm font-semibold text-white bg-primary-600 rounded-lg">
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
