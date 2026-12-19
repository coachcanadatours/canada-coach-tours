import { NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import { z } from "zod";
import {
  ADMIN_COOKIE_NAME,
  ADMIN_COOKIE_OPTIONS,
  createAdminSessionToken,
  isAdminAuthenticated,
  isAdminPasswordConfigured,
  verifyAdminPassword,
} from "@/lib/adminAuth";

const LoginSchema = z.object({
  password: z.string().min(1, "Password is required"),
});

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({
    authenticated,
    configured: isAdminPasswordConfigured(),
  });
}

export async function POST(req: Request) {
  if (!isAdminPasswordConfigured()) {
    metric("admin.login", 1, { outcome: "unconfigured" });
    return NextResponse.json(
      {
        error:
          "ADMIN_DASHBOARD_PASSWORD is not configured in environment variables yet.",
      },
      { status: 503 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = LoginSchema.safeParse(body);
  if (!parsed.success) {
    metric("admin.login", 1, { outcome: "invalid_input" });
    return NextResponse.json({ error: "Please enter the admin password." }, { status: 400 });
  }

  if (!verifyAdminPassword(parsed.data.password)) {
    metric("admin.login", 1, { outcome: "unauthorized" });
    return NextResponse.json({ error: "Incorrect admin passcode." }, { status: 401 });
  }

  const token = createAdminSessionToken();
  const res = NextResponse.json({ authenticated: true });
  res.cookies.set(ADMIN_COOKIE_NAME, token, ADMIN_COOKIE_OPTIONS);
  metric("admin.login", 1, { outcome: "success" });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    ...ADMIN_COOKIE_OPTIONS,
    maxAge: 0,
  });
  return res;
}
