import * as z from "zod";

export const loginFormSchema = z.object({
  email: z.email().min(1, "Email tidak boleh kosong"),
  password: z.string().min(8, "Password minimal 8 karakter").max(16, "Password maksimal 16 karakter"),
});

export const registerFormSchema = z.object({
  firstName: z.string().min(1, "Nama depan tidak boleh kosong"),
  lastName: z.string().min(1, "Nama belakang tidak boleh kosong"),
  email: z.email().min(1, "Email tidak boleh kosong"),
  password: z.string().min(8, "Password minimal 8 karakter").max(16, "Password maksimal 16 karakter"),
});

export type LoginForm = z.infer<typeof loginFormSchema>;
export type RegisterForm = z.infer<typeof registerFormSchema>;
