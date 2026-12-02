import { NextRequest, NextResponse } from "next/server";
import { api } from "./configs/axios";
import { Profile } from "./types/auth";
import { cookies } from "next/headers";

export default async function proxy(request: NextRequest) {
  let accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;

  if (!accessToken && !refreshToken && request.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  const response = NextResponse.next();

  if (!accessToken && refreshToken && request.nextUrl.pathname.startsWith("/dashboard")) {
    try {
      const { headers } = await api.put("/auth/token", undefined, {
        headers: {
          Cookie: `refreshToken=${refreshToken}`,
        },
      });

      const cookieHeader = headers["set-cookie"]?.map((cookie) => cookie.split("; ")).flat();
      const newAccessToken = cookieHeader?.[0]?.split("=")[1];

      if (!newAccessToken) {
        return NextResponse.redirect(new URL("/auth/login", request.url));
      }

      accessToken = newAccessToken;

      console.log(cookieHeader);

      response.headers.append("Set-Cookie", cookieHeader.join("; "));
    } catch (error) {
      return NextResponse.redirect(new URL("/auth/login", request.url));
    }
  }

  const token = {
    accessToken,
    refreshToken,
  };

  try {
    const { data: profile } = await api.get<{ success: boolean; data: Profile }>("/auth/me", {
      headers: {
        Cookie: Object.entries(token)
          .map(([key, value]) => `${key}=${value}`)
          .join("; "),
      },
    });

    const dashboardRole = request.nextUrl.pathname.replace("/dashboard/", "");

    if (request.nextUrl.pathname.includes(`/${profile.data.role}`) && profile.data.role !== dashboardRole)
      return NextResponse.redirect(new URL("/forbidden", request.url));

    return response;
  } catch (error) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
