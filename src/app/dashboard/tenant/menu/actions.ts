"use server";

import { api } from "@/configs/axios/server";
import { FormState } from "@/types/general";
import { MenuFormState } from "@/types/menu";
import { menuFormSchema } from "@/validations/menu-validation";
import { cookies } from "next/headers";

export async function createMenu(prevState: MenuFormState, formData: FormData) {
  const validatedData = menuFormSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    category: formData.get("category"),
    price: formData.get("price"),
    stock: formData.get("stock"),
    isAvailable: formData.get("isAvailable"),
    image: formData.get("image"),
  });

  if (!validatedData.success) {
    return {
      status: "error",
      errors: {
        ...validatedData.error.flatten().fieldErrors,
        _form: [],
      },
    };
  }

  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken");
    const refreshToken = cookieStore.get("refreshToken");

    await api.post("/menus", formData, {
      headers: {
        Cookie: `accessToken=${accessToken?.value}; refreshToken=${refreshToken?.value}`,
      },
    });

    return {
      status: "success",
    };
  } catch (error) {
    return {
      status: "error",
      errors: {
        ...prevState.errors,
        _form: [(error as Error).message],
      },
    };
  }
}

export async function updateMenu(prevState: MenuFormState, formData: FormData) {
  const validatedData = menuFormSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    category: formData.get("category"),
    price: formData.get("price"),
    stock: formData.get("stock"),
    isAvailable: formData.get("isAvailable"),
    image: formData.get("image"),
  });

  if (!validatedData.success) {
    return {
      status: "error",
      errors: {
        ...validatedData.error.flatten().fieldErrors,
        _form: [],
      },
    };
  }

  const id = formData.get("id");

  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken");
    const refreshToken = cookieStore.get("refreshToken");

    await api.put(`/menus/${id}`, formData, {
      headers: {
        Cookie: `accessToken=${accessToken?.value}; refreshToken=${refreshToken?.value}`,
      },
    });

    return {
      status: "success",
    };
  } catch (error) {
    return {
      status: "error",
      errors: {
        ...prevState.errors,
        _form: [(error as Error).message],
      },
    };
  }
}

export async function deleteMenu(prevState: FormState, formData: FormData) {
  const id = formData.get("id");

  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken");
    const refreshToken = cookieStore.get("refreshToken");

    await api.delete(`/menus/${id}`, {
      headers: {
        Cookie: `accessToken=${accessToken?.value}; refreshToken=${refreshToken?.value}`,
      },
    });

    return {
      status: "success",
    };
  } catch (error) {
    return {
      status: "error",
      errors: {
        ...prevState.errors,
        _form: [(error as Error).message],
      },
    };
  }
}
