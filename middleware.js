import { NextResponse } from "next/server";

export function middleware(request) {
  const response = NextResponse.next();
  const existingUid = request.cookies.get("mimi_uid")?.value;

  const uid = existingUid || crypto.randomUUID();

  if (!existingUid) {
    response.cookies.set("mimi_uid", uid, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 365, // 1 year
    });
  }

  // Forward uid as a request header so API routes can read it
  response.headers.set("x-mimi-uid", uid);

  return response;
}

export const config = {
  matcher: ["/chat", "/api/chat"],
};
