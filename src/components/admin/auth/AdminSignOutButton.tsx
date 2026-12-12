"use client";

import { useState } from "react";

export default function AdminSignOutButton() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSignOut() {
    if (isLoading) return;

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(
        "/api/admin/auth/session",
        {
          method: "DELETE",
          credentials: "same-origin",
        },
      );

      if (!response.ok) {
        throw new Error("Sign out failed.");
      }

      window.location.replace("/admin/sign-in");
    } catch {
      setError(
        "Unable to sign out. Please try again.",
      );

      setIsLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleSignOut}
        disabled={isLoading}
        className="rounded-lg bg-brand-ink px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "Signing out..." : "Sign out"}
      </button>

      {error && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}