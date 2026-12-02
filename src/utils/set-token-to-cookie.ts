import { cookies } from "next/headers";

export async function setTokenToCookie(accessToken: string | undefined, refreshToken: string | undefined) {
  const cookieStore = await cookies();

  cookieStore.set("accessToken", accessToken ?? "", {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    maxAge: 1 * 60 * 60 * 1000,
  });

  cookieStore.set("refreshToken", refreshToken ?? "", {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    maxAge: 6 * 24 * 60 * 60 * 1000,
  });
}
