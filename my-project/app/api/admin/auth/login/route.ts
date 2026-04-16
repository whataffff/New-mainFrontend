import { NextResponse } from "next/server";
import {
  ADMIN_AUTH_COOKIE,
  getAdminCookieValue,
  isValidAdminCredentials,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      login?: unknown;
      password?: unknown;
    };

    const login = typeof body.login === "string" ? body.login.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!isValidAdminCredentials(login, password)) {
      return NextResponse.json(
        { ok: false, message: "Неверный логин или пароль" },
        { status: 401 }
      );
    }

    const response = NextResponse.json({ ok: true });
    response.cookies.set({
      name: ADMIN_AUTH_COOKIE,
      value: getAdminCookieValue(),
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 12,
    });

    return response;
  } catch (error) {
    console.error("Admin login error", error);
    return NextResponse.json(
      { ok: false, message: "Ошибка авторизации" },
      { status: 500 }
    );
  }
}
