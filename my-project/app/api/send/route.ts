import { NextResponse } from "next/server";



export async function POST(request: Request) {
  try {
    const emailServiceUrl = process.env.EMAIL_SERVICE_URL;
    if (!emailServiceUrl) {
      console.error("EMAIL_SERVICE_URL is not set");
      return NextResponse.json(
        { ok: false, error: "EMAIL_SERVICE_NOT_CONFIGURED" },
        { status: 503 },
      );
    }

    const payload = await request.json();

    const response = await fetch(emailServiceUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const responseText = await response.text();
    let data: unknown = null;

    try {
      data = responseText ? JSON.parse(responseText) : null;
    } catch {
      data = responseText;
    }

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: "EMAIL_SERVICE_ERROR",
          details: data,
        },
        { status: response.status },
      );
    }

    return NextResponse.json(data ?? { ok: true }, { status: 200 });
  } catch (error) {
    console.error("Send route error", error);
    return NextResponse.json(
      { ok: false, error: "INTERNAL_ERROR" },
      { status: 500 },
    );
  }
}
