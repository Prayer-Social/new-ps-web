import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";

import { requireAdminSession } from "@/lib/auth/session";
import AdminSignOutButton from "@/components/admin/auth/AdminSignOutButton";

export const metadata: Metadata = {
  title: "Dashboard",
};

async function ProtectedDashboard() {
  await requireAdminSession();

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="w-full max-w-xl rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm sm:p-10">
        <div className="relative mx-auto mb-6 h-16 w-52">
          <Image
            src="/images/logo.png"
            alt="Prayer.Social"
            fill
            sizes="208px"
            className="object-contain"
          />
        </div>

        <div className="mb-4 inline-flex rounded-full bg-green-50 px-4 py-2 text-xs font-semibold text-green-700">
          Administrator authenticated
        </div>

        <h1 className="text-3xl font-bold text-brand-ink">
          Welcome to Prayer.Social Admin
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-gray-500">
          Your administrator session has been securely
          established. You are authorized to access the
          administration portal.
        </p>

        <div className="my-8 border-t border-gray-100" />

        <AdminSignOutButton />
      </div>
    </main>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div
            role="status"
            className="flex items-center gap-3 text-sm text-gray-500"
          >
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-gray-200 border-t-brand-orange" />
            Verifying your session...
          </div>
        </div>
      }
    >
      <ProtectedDashboard />
    </Suspense>
  );
}