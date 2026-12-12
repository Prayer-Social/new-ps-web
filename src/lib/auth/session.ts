import "server-only";

import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import type { VerifiedFirebaseUser } from "./firebase-token";

export const ADMIN_SESSION_COOKIE = "ps_admin_session";

const SESSION_DURATION = 30 * 60;
const SESSION_ISSUER = "prayer-social-website";
const SESSION_AUDIENCE = "prayer-social-admin";

export type AdminSession = {
  uid: string;
  expiresAt: number;
};

function getSessionSecret(): Uint8Array {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret || !/^[a-f0-9]{64}$/i.test(secret)) {
    throw new Error(
      "ADMIN_SESSION_SECRET must be a 64-character hexadecimal secret.",
    );
  }

  return new TextEncoder().encode(secret);
}

export function isAllowedAdmin(uid: string): boolean {
  const allowedUids = (
    process.env.ADMIN_ALLOWED_UIDS ?? ""
  )
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);

  return allowedUids.includes(uid);
}

export async function createAdminSession(
  user: VerifiedFirebaseUser,
) {
  if (!isAllowedAdmin(user.uid)) {
    throw new Error("Administrator access denied.");
  }

  const now = Math.floor(Date.now() / 1000);

  const expiresAt = Math.min(
    now + SESSION_DURATION,
    user.expiresAt,
  );

  if (expiresAt <= now) {
    throw new Error("Authentication has expired.");
  }

  const token = await new SignJWT({
    role: "admin",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.uid)
    .setIssuer(SESSION_ISSUER)
    .setAudience(SESSION_AUDIENCE)
    .setIssuedAt(now)
    .setExpirationTime(expiresAt)
    .sign(getSessionSecret());

  return {
    token,
    maxAge: expiresAt - now,
  };
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();

  const token = cookieStore.get(
    ADMIN_SESSION_COOKIE,
  )?.value;

  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(
      token,
      getSessionSecret(),
      {
        algorithms: ["HS256"],
        issuer: SESSION_ISSUER,
        audience: SESSION_AUDIENCE,
        requiredClaims: ["sub", "iat", "exp"],
      },
    );

    if (
      typeof payload.sub !== "string" ||
      typeof payload.exp !== "number" ||
      payload.role !== "admin" ||
      !isAllowedAdmin(payload.sub)
    ) {
      return null;
    }

    return {
      uid: payload.sub,
      expiresAt: payload.exp,
    };
  } catch {
    return null;
  }
}

export async function requireAdminSession(): Promise<AdminSession> {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/sign-in");
  }

  return session;
}