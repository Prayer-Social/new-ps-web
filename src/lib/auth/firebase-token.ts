import "server-only";

import {
  decodeProtectedHeader,
  importX509,
  jwtVerify,
} from "jose";

const FIREBASE_CERTIFICATES_URL =
  "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com";

type FirebaseCertificates = Record<string, string>;

export type VerifiedFirebaseUser = {
  uid: string;
  expiresAt: number;
};

let certificateCache: {
  certificates: FirebaseCertificates;
  expiresAt: number;
} | null = null;

async function getFirebaseCertificates(): Promise<FirebaseCertificates> {
  const now = Date.now();

  if (
    certificateCache &&
    certificateCache.expiresAt > now
  ) {
    return certificateCache.certificates;
  }

  const response = await fetch(FIREBASE_CERTIFICATES_URL, {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error("Unable to retrieve Firebase certificates.");
  }

  const certificates =
    (await response.json()) as FirebaseCertificates;

  const cacheControl =
    response.headers.get("cache-control") ?? "";

  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);

  const maxAge = maxAgeMatch
    ? Number(maxAgeMatch[1])
    : 0;

  certificateCache = {
    certificates,
    expiresAt: Date.now() + maxAge * 1000,
  };

  return certificates;
}

export async function verifyFirebaseIdToken(
  idToken: string,
): Promise<VerifiedFirebaseUser> {
  const projectId =
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

  if (!projectId) {
    throw new Error("Firebase project ID is missing.");
  }

  if (!idToken || idToken.length > 16000) {
    throw new Error("Invalid Firebase token.");
  }

  const header = decodeProtectedHeader(idToken);

  if (
    header.alg !== "RS256" ||
    typeof header.kid !== "string" ||
    !header.kid
  ) {
    throw new Error("Invalid Firebase token header.");
  }

  const certificates = await getFirebaseCertificates();

  if (
    !Object.prototype.hasOwnProperty.call(
      certificates,
      header.kid,
    )
  ) {
    throw new Error("Unknown Firebase signing certificate.");
  }

  const certificate = certificates[header.kid];

  const publicKey = await importX509(
    certificate,
    "RS256",
  );

  const { payload } = await jwtVerify(
    idToken,
    publicKey,
    {
      algorithms: ["RS256"],
      issuer: `https://securetoken.google.com/${projectId}`,
      audience: projectId,
      requiredClaims: [
        "iss",
        "aud",
        "sub",
        "iat",
        "exp",
        "auth_time",
      ],
    },
  );

  const now = Math.floor(Date.now() / 1000);

  const uid = payload.sub;
  const issuedAt = payload.iat;
  const expiresAt = payload.exp;
  const authTime = payload.auth_time;

  if (typeof uid !== "string" || !uid || uid.length > 128) {
  throw new Error("Invalid Firebase user UID.");
}

if (payload.aud !== projectId) {
  throw new Error("Firebase project audience mismatch.");
}

if (
  typeof issuedAt !== "number" ||
  !Number.isInteger(issuedAt)
) {
  throw new Error("Invalid token issued-at timestamp.");
}

if (issuedAt > now) {
  throw new Error("Token was issued in the future.");
}

if (
  typeof expiresAt !== "number" ||
  expiresAt <= now
) {
  throw new Error("Firebase ID token has expired.");
}

if (
  typeof authTime !== "number" ||
  !Number.isInteger(authTime) ||
  authTime <= 0
) {
  throw new Error("Invalid Firebase authentication timestamp.");
}

if (authTime > issuedAt) {
  throw new Error(
    "Authentication time is later than token issuance time.",
  );
}

if (now - authTime > 300) {
  throw new Error(
    "Firebase authentication is older than five minutes.",
  );
}

  return {
    uid,
    expiresAt,
  };
}