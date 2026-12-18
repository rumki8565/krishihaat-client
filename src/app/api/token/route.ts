import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { SignJWT } from "jose";
import { auth } from "@/lib/auth";

const TOKEN_LIFETIME_SECONDS = 3600;

export async function GET(): Promise<NextResponse> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 },
    );
  }

  const secret: string | undefined = process.env.JWT_SECRET;
  if (!secret) {
    return NextResponse.json(
      { success: false, message: "Server is not configured" },
      { status: 500 },
    );
  }

  const token: string = await new SignJWT({
    email: session.user.email.toLowerCase(),
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${TOKEN_LIFETIME_SECONDS}s`)
    .sign(new TextEncoder().encode(secret));

  return NextResponse.json(
    { token, expiresAt: Date.now() + TOKEN_LIFETIME_SECONDS * 1000 },
    { headers: { "Cache-Control": "no-store" } },
  );
}
