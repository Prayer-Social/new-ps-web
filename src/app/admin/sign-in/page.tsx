import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import AdminSignInForm from "@/components/admin/auth/AdminSignInForm";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function AdminSignInPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F7FA] px-4 py-12 sm:px-6">
      <div className="w-full max-w-[440px]">

        {/* Sign-in card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">

          {/* Logo */}
          <div className="mb-8 flex flex-col items-center">
            <Link
              href="/"
              aria-label="Prayer.Social homepage"
              className="relative block h-16 w-52"
            >
              <Image
                src="/images/logo.png"
                alt="Prayer.Social"
                fill
                sizes="208px"
                className="object-contain"
              />
            </Link>

            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500">
              Administration Portal
            </p>
          </div>

          {/* Welcome message */}
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">
              Welcome back
            </h1>

            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              Sign in to manage your Prayer.Social
              website.
            </p>
          </div>

          {/* Firebase sign-in form */}
          <AdminSignInForm />

          {/* Security notice */}
          <div className="mt-6 flex items-center justify-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0 text-gray-400"
              aria-hidden="true"
            >
              <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
              <path d="m9 12 2 2 4-4" />
            </svg>

            <p className="text-xs text-gray-500">
              Restricted to authorized personnel
            </p>
          </div>

          {/* Divider */}
          <div className="my-6 border-t border-gray-100" />

          {/* Back to website */}
          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-brand-ink transition hover:text-brand-orange focus-visible:outline-2 focus-visible:outline-brand-orange"
            >
              <span aria-hidden="true">←</span>
              Back to website
            </Link>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-gray-400">
          Prayer.Social — Administration Portal
        </p>
      </div>
    </main>
  );
}