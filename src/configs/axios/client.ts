import axios from "axios";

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
      await api.put("/auth/token");
      return api(config); // Melakukan pengiriman request kembali dengan konfigurasi sama seperti request sebelumnya yang gagal
    } catch (error) {
      // Error handling
      return Promise.reject(error);
    }
  }
);
