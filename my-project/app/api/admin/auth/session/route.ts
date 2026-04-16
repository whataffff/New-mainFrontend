import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_AUTH_COOKIE, getAdminCookieValue } from "@/lib/admin-auth";

export async function GET() {
  const cookieStore = await cookies();
  const cookie = cookieStore.get(ADMIN_AUTH_COOKIE)?.value;
  const authenticated = cookie === getAdminCookieValue();

  return NextResponse.json({ ok: true, authenticated });
}
