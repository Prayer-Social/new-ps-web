import { NextRequest, NextResponse } from "next/server";

import { verifyFirebaseIdToken } from "@/lib/auth/firebase-token";

import {
  ADMIN_SESSION_COOKIE,
  createAdminSession,
  isAllowedAdmin,
} from "@/lib/auth/session";

function isAllowedOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  const allowedOrigin = process.env.ADMIN_APP_ORIGIN;

  return Boolean(
    origin &&
    allowedOrigin &&
    origin === allowedOrigin,
  );
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

// Create administrator session
export async function POST(request: NextRequest) {
  if (!isAllowedOrigin(request)) {
    return jsonResponse(
      { message: "Request origin is not allowed." },
      403,
    );
  }

  const authorization =
    request.headers.get("authorization");

  if (!authorization?.startsWith("Bearer ")) {
    return jsonResponse(
      { message: "Authentication token is required." },
      401,
    );
  }

  const idToken = authorization.slice(7).trim();


 let firebaseUser;

try {
  firebaseUser = await verifyFirebaseIdToken(idToken);
} catch (error: unknown) {
  if (error instanceof Error) {
    console.error("[Admin Auth] Token verification failed:", {
      name: error.name,
      message: error.message,
    });
  } else {
    console.error("[Admin Auth] Unknown verification failure");
  }

  return jsonResponse(
    { message: "Unable to verify authentication." },
    401,
  );
}

  if (!isAllowedAdmin(firebaseUser.uid)) {
    return jsonResponse(
      {
        message:
          "Your account is not authorized to access the administration portal.",
      },
      403,
    );
  }

  try {
    const session =
      await createAdminSession(firebaseUser);

    const response = jsonResponse(
      {
        success: true,
        message: "Administrator session established.",
      },
      200,
    );

    response.cookies.set(
      ADMIN_SESSION_COOKIE,
      session.token,
      {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: session.maxAge,
      },
    );

    return response;
 } catch (error: unknown) {
  if (process.env.NODE_ENV === "development") {
    console.error(
      "[Admin Auth] Session creation failed:",
      error instanceof Error
        ? { name: error.name, message: error.message }
        : "Unknown session error",
    );
  }

  return jsonResponse(
    { message: "Unable to establish a session." },
    500,
  );
}
}

// Remove administrator session
export async function DELETE(request: NextRequest) {
  if (!isAllowedOrigin(request)) {
    return jsonResponse(
      { message: "Request origin is not allowed." },
      403,
    );
  }

  const response = jsonResponse(
    {
      success: true,
      message: "Signed out successfully.",
    },
    200,
  );

  response.cookies.set(
    ADMIN_SESSION_COOKIE,
    "",
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 0,
    },
  );

  return response;
}