"use server";

import { api } from "@/configs/axios/server";
import { INITIAL_STATE_LOGIN_FORM } from "@/constants/auth-constant";
import { LoginFormState, RegisterFormState, Profile } from "@/types/auth";
import { loginFormSchema, registerFormSchema } from "@/validations/auth-validation";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import axios from "axios";
import { getTokenFromCookie } from "@/utils/get-token-from-cookie";
import { setTokenToCookie } from "@/utils/set-token-to-cookie";

export async function login(prevState: LoginFormState, formData: FormData | null) {
  if (!formData) return INITIAL_STATE_LOGIN_FORM;

  const validatedFields = loginFormSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return {
      status: "error",
      errors: {
        ...validatedFields.error.flatten().fieldErrors,
        _form: [],
      },
    };
  }

  let role: Profile["role"];

  try {
    const { headers } = await api.post("/auth/login", validatedFields.data);
    const cookieHeader = headers["set-cookie"]?.map((cookie) => cookie.split(";")[0]);

    const { accessToken, refreshToken } = await getTokenFromCookie(cookieHeader);

    const { data: profile } = await api.get<{ success: boolean; data: Profile }>("/auth/me", {
      headers: {
        Cookie: cookieHeader?.join("; "),
      },
    });

    const cookieStore = await cookies();
    cookieStore.set("profile", JSON.stringify(profile.data), {
      httpOnly: true,
      path: "/",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 365,
    });

    setTokenToCookie(accessToken, refreshToken);

    role = profile.data.role;

    revalidatePath("/dashboard", "layout");
  } catch (error) {
    const message = axios.isAxiosError(error) ? error.response?.data.message : "Terjadi kesalahan";

    return {
      status: "error",
      errors: {
        ...prevState.errors,
        _form: [message],
      },
    };
  }

  redirect(`/dashboard/${role !== "USER" ? role.toLowerCase() : "customer"}`);
}

export async function register(prevState: RegisterFormState, formData: FormData) {
  const validatedFields = registerFormSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return {
      status: "error",
      errors: {
        ...validatedFields.error.flatten().fieldErrors,
        _form: [],
      },
    };
  }

  let role: Profile["role"];

  try {
    await api.post("/auth/register", validatedFields.data);
    const { headers } = await api.post("/auth/login", { email: validatedFields.data.email, password: validatedFields.data.password });
    const cookieHeader = headers["set-cookie"]?.map((cookie) => cookie.split(";")[0]);

    const { accessToken, refreshToken } = await getTokenFromCookie(cookieHeader);

    const { data: profile } = await api.get<{ success: boolean; data: Profile }>("/auth/me", {
      headers: {
        Cookie: cookieHeader?.join("; "),
      },
    });

    const cookieStore = await cookies();
    cookieStore.set("profile", JSON.stringify(profile.data), {
      httpOnly: true,
      path: "/",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 365,
    });

    setTokenToCookie(accessToken, refreshToken);

    role = profile.data.role;

    revalidatePath("/dashboard", "layout");
  } catch (error) {
    const message = axios.isAxiosError(error) ? error.response?.data.message : "Terjadi kesalahan";

    return {
      status: "error",
      errors: {
        ...prevState.errors,
        _form: [message],
      },
    };
  }

  redirect(`/dashboard/${role.toLowerCase()}`);
}

export async function logout() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken");
  const refreshToken = cookieStore.get("refreshToken");

  try {
    await api.delete("/auth/logout", {
      headers: {
        Cookie: `accessToken=${accessToken?.value}; refreshToken=${refreshToken?.value}`,
      },
    });
    cookieStore.delete("profile");
    cookieStore.delete("accessToken");
    cookieStore.delete("refreshToken");
    revalidatePath("/dashboard", "layout");
  } catch (error) {
    console.error(error);
  }

  redirect("/auth/login");
}
