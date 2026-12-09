"use server";

import { api } from "@/configs/axios/server";
import { CategoryMenuFormState } from "@/types/category";
import { FormState } from "@/types/general";
import { categoryMenuFormSchema } from "@/validations/category-menu-validation";
import { cookies } from "next/headers";

export async function createCategoryMenu(prevState: CategoryMenuFormState, formData: FormData) {
  const validatedFields = categoryMenuFormSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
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

  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken");
    const refreshToken = cookieStore.get("refreshToken");

    await api.post("/categories", validatedFields.data, {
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

export async function updateCategoryMenu(prevState: CategoryMenuFormState, formData: FormData) {
  const validatedFields = categoryMenuFormSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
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

  const id = formData.get("id");

  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken");
    const refreshToken = cookieStore.get("refreshToken");

    await api.put(`/categories/${id}`, validatedFields.data, {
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

export async function deletCategoryMenu(prevState: FormState, formData: FormData) {
  const id = formData.get("id");

  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken");
    const refreshToken = cookieStore.get("refreshToken");

    await api.delete(`/categories/${id}`, {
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
