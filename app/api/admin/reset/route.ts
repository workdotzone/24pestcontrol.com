import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/db";
import Admin from "@/models/Admin";
import {
  clearLoginFailures,
  isAdminAuthConfigured,
  isAdminSetupKeyConfigured,
  isLoginRateLimited,
  isSameOriginRequest,
  recordLoginFailure,
  verifyAdminSetupKey,
} from "@/lib/adminAuth";

/**
 * Resets the single admin account's email and password.
 * Proof of ownership is the server's ADMIN_SETUP_KEY (set in Vercel), the same key used for first-time setup.
 * Failed attempts share the sign-in rate limit.
 */
export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ success: false, message: "Invalid request origin" }, { status: 403 });
  }
  if (!isAdminAuthConfigured()) {
    return NextResponse.json({
      success: false,
      message: "Admin authentication is not configured. Set JWT_SECRET to a random value of at least 32 characters.",
    }, { status: 503 });
  }
  if (!isAdminSetupKeyConfigured()) {
    return NextResponse.json({
      success: false,
      message: "Password reset is locked until a random ADMIN_SETUP_KEY of at least 32 characters is configured on the server.",
    }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: "Please submit valid reset details." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ success: false, message: "Please submit valid reset details." }, { status: 400 });
  }

  const { email: rawEmail, password, setupKey } = body as Record<string, unknown>;
  const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({ success: false, message: "Enter a valid email address." }, { status: 400 });
  }
  if (
    typeof password !== "string"
    || password.length < 12
    || new TextEncoder().encode(password).length > 72
  ) {
    return NextResponse.json({
      success: false,
      message: "Use a password with at least 12 characters and no more than 72 bytes.",
    }, { status: 400 });
  }

  try {
    if (await isLoginRateLimited(request)) {
      return NextResponse.json({
        success: false,
        message: "Too many unsuccessful attempts. Wait 15 minutes before trying again.",
      }, { status: 429, headers: { "Retry-After": "900" } });
    }
    if (!verifyAdminSetupKey(setupKey)) {
      await recordLoginFailure(request);
      return NextResponse.json({ success: false, message: "Invalid setup key." }, { status: 401 });
    }

    await dbConnect();
    const hashedPassword = await bcrypt.hash(password, 12);
    const admin = await Admin.findOneAndUpdate(
      {},
      { $set: { email, password: hashedPassword } },
      { sort: { createdAt: 1 }, new: true, runValidators: true },
    );
    if (!admin) {
      return NextResponse.json({
        success: false,
        message: "No admin account exists yet. Reload the page to create one.",
      }, { status: 404 });
    }

    await clearLoginFailures(request);
    return NextResponse.json({
      success: true,
      message: "Admin email and password updated. Sign in with your new details.",
    });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === 11000) {
      return NextResponse.json({ success: false, message: "That email is already used by another admin account." }, { status: 409 });
    }
    console.error("Admin password reset error:", error);
    return NextResponse.json({
      success: false,
      message: "Unable to reset the admin account. Please try again.",
    }, { status: 503 });
  }
}
