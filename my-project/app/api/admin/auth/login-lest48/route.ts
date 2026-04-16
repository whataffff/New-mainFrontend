import { NextResponse } from "next/server";
import {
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
        { ok: false, message: "Неверные данные для входа" },
        { status: 401 }
      );
    }

    // No cookie on purpose: adminLEST48 must ask credentials every new visit.
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("AdminLEST48 login error", error);
    return NextResponse.json(
      { ok: false, message: "Ошибка авторизации" },
      { status: 500 }
    );
  }
}
