"use server";

import { api } from "@/configs/axios/server";
import { FormState } from "@/types/general";
import { TenantFormState } from "@/types/tenant";
import { tenantFormSchema, updateTenantFormSchema } from "@/validations/tenant-validation";
import { cookies } from "next/headers";

export async function createTenant(prevState: TenantFormState, formData: FormData) {
  const validatedField = tenantFormSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    phoneNumber: formData.get("phoneNumber"),
    status: formData.get("status"),
    logo: formData.get("logo"),
  });

  if (!validatedField.success) {
    return {
      status: "error",
      errors: {
        ...validatedField.error.flatten().fieldErrors,
        _form: [],
      },
    };
  }

  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken");
    const refreshToken = cookieStore.get("refreshToken");

    const validatedFormData = new FormData();
    Object.entries(validatedField.data).forEach(([key, value]) => validatedFormData.append(key, value));

    await api.post("/tenants", validatedFormData, {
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

export async function updateTenant(prevState: TenantFormState, formData: FormData) {
  const id = formData.get("id");

  if (!id) {
    return {
      status: "error",
      errors: {
        ...prevState.errors,
        _form: ["Id tidak valid"],
      },
    };
  }

  const validatedField = updateTenantFormSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    phoneNumber: formData.get("phoneNumber"),
    status: formData.get("status"),
    logo: formData.get("logo"),
  });

  if (!validatedField.success) {
    return {
      status: "error",
      errors: {
        ...validatedField.error.flatten().fieldErrors,
        _form: [],
      },
    };
  }

  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken");
    const refreshToken = cookieStore.get("refreshToken");

    const validatedFormData = new FormData();
    Object.entries(validatedField.data).forEach(([key, value]) => {
      if (value) {
        validatedFormData.append(key, value);
      }
    });

    await api.put(`/tenants/${id}`, validatedFormData, {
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

export async function deleteTenant(prevState: FormState, formData: FormData) {
  const id = formData.get("id");

  if (!id) {
    return {
      status: "error",
      errors: {
        ...prevState.errors,
        _form: ["Id tidak valid"],
      },
    };
  }

  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken");
    const refreshToken = cookieStore.get("refreshToken");

    await api.delete(`/tenants/${id}`, {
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
