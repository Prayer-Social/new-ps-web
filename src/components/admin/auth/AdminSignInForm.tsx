"use client";

import { useState, type FormEvent } from "react";
import { FirebaseError } from "firebase/app";
import {
  inMemoryPersistence,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import { getFirebaseAuth } from "@/lib/firebase/client";

function getSignInErrorMessage(error: unknown): string {
  if (!(error instanceof FirebaseError)) {
    return "Something went wrong. Please try again.";
  }

  switch (error.code) {
    case "auth/invalid-email":
      return "Please enter a valid email address.";

    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/user-disabled":
      return "Unable to sign in with these credentials.";

    case "auth/too-many-requests":
      return "Too many sign-in attempts. Please try again later.";

    case "auth/network-request-failed":
      return "Network error. Please check your internet connection.";

    case "auth/operation-not-allowed":
      return "Email and password sign-in is not currently available.";

    case "auth/invalid-api-key":
    case "auth/app-not-authorized":
      return "Authentication configuration error. Please contact the administrator.";

    default:
      return "Unable to sign in. Please try again.";
  }
}

export default function AdminSignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [error, setError] = useState("");
 

 async function handleSubmit(
  event: FormEvent<HTMLFormElement>,
) {
  event.preventDefault();

  if (isLoading) return;

  setError("");

  if (!email.trim() || !password) {
    setError(
      "Please enter your email address and password.",
    );
    return;
  }

  setIsLoading(true);

  try {
    const auth = getFirebaseAuth();

    await setPersistence(auth, inMemoryPersistence);

    const userCredential =
      await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );

    let sessionCreated = false;

    try {
      const idToken =
        await userCredential.user.getIdToken();

      const response = await fetch(
        "/api/admin/auth/session",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${idToken}`,
          },
          credentials: "same-origin",
        },
      );

      if (response.status === 403) {
        setError(
          "Your account is not authorized to access the administration portal.",
        );
        return;
      }

     if (!response.ok) {
  const data = await response.json().catch(() => null);

  if (process.env.NODE_ENV === "development") {
    console.error("[Admin Auth] Session request failed:", {
      status: response.status,
      message: data?.message,
    });
  }

  setError(
    typeof data?.message === "string"
      ? data.message
      : "Unable to establish an administrator session. Please try again.",
  );

  return;
}

      sessionCreated = true;
    } finally {
      // The Firebase client session is no longer needed.
      // The server now manages the website session.
      await signOut(auth).catch(() => undefined);
    }

    if (sessionCreated) {
      setPassword("");
      setShowPassword(false);

      window.location.replace("/admin");
    }
  } catch (error: unknown) {
    setError(getSignInErrorMessage(error));
  } finally {
    setIsLoading(false);
  }
}

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
      aria-busy={isLoading}
    >
      {/* Error message */}
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}


      {/* Email address */}
      <div className="space-y-2">
        <label
          htmlFor="email"
          className="block text-sm font-semibold text-brand-ink"
        >
          Email address
        </label>

        <input
          id="email"
          name="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email address"
          autoComplete="username"
          disabled={isLoading}
          required
          className="h-12 w-full rounded-lg border border-gray-200 bg-white px-4 text-sm text-brand-ink outline-none transition placeholder:text-gray-400 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 disabled:cursor-not-allowed disabled:bg-gray-50"
        />
      </div>

      {/* Password */}
      <div className="space-y-2">
        <label
          htmlFor="password"
          className="block text-sm font-semibold text-brand-ink"
        >
          Password
        </label>

        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(event) =>
              setPassword(event.target.value)
            }
            placeholder="Enter your password"
            autoComplete="current-password"
            disabled={isLoading}
            required
            className="h-12 w-full rounded-lg border border-gray-200 bg-white py-3 pl-4 pr-20 text-sm text-brand-ink outline-none transition placeholder:text-gray-400 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 disabled:cursor-not-allowed disabled:bg-gray-50"
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword((previous) => !previous)
            }
            disabled={isLoading}
            aria-label={
              showPassword
                ? "Hide password"
                : "Show password"
            }
            className="absolute inset-y-0 right-4 flex items-center text-xs font-semibold text-gray-500 transition hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-brand-orange"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      {/* Submit button */}
      <button
        type="submit"
        disabled={isLoading}
        className="flex h-12 w-full items-center justify-center gap-3 rounded-lg bg-brand-orange px-4 text-sm font-bold text-brand-ink transition hover:bg-[#DA8419] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading && (
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-brand-ink/30 border-t-brand-ink"
          />
        )}

        {isLoading ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}