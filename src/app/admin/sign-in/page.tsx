import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function AdminSignInPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-brand-ink">
            Prayer<span className="text-brand-orange">.</span>Social
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Administration Portal
          </p>
        </div>

        <div className="mb-6 h-px bg-gray-100" />

        <h2 className="text-xl font-semibold">
          Admin Sign In
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-gray-500">
          The Prayer.Social administration portal is
          being prepared.
        </p>

        <div className="mt-6 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
          Admin layout configured
        </div>
      </div>
    </main>
  );
}