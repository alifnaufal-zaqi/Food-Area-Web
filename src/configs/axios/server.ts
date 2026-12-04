import axios from "axios";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? "",
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config; // mengambil konfigurasi request yang gagal seperti method, body, params, dll.
    const shouldRetry = error.response?.status === 401; // Kondisi yang harus di penuhi jika request gagal.

    if (!shouldRetry) return Promise.reject(error); // Akan mengembalikan error jika status bukan 401

    // Kode untuk mengupdate refresh token
    try {
      // Kode update refresh token
      const cookieStore = await cookies();
      const refreshToken = cookieStore.get("refreshToken");

      if (!refreshToken?.value) redirect("/auth/login");

      const { headers } = await api.put("/auth/token", undefined, {
        headers: {
          Cookie: `refreshToken=${refreshToken?.value ?? ""}`,
        },
      });

      const cookieHeader = headers["set-cookie"]?.map((cookie) => cookie.split("; ")).flat();
      const newAccessToken = cookieHeader?.[0].split("=")[1];

      config.headers.Cookie = `accessToken=${newAccessToken}; refreshToken=${refreshToken?.value ?? ""}`;

      cookieStore.set("accessToken", newAccessToken ?? "", {
        httpOnly: true,
        path: "/",
        sameSite: "lax",
        maxAge: 1 * 60 * 60 * 1000,
      });
    } catch (error) {
      return Promise.reject(error);
    }

    return api(config); // Melakukan pengiriman request kembali dengan konfigurasi sama seperti request sebelumnya yang gagal
  }
);
