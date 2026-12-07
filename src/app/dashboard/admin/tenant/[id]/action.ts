"use server";

import { api } from "@/configs/axios/server";
import { FormState } from "@/types/general";
import { TenantUserFormState } from "@/types/tenant";
import { tenantUserFormSchema } from "@/validations/tenant-validation";
import { cookies } from "next/headers";

export async function createTenantUser(prevState: TenantUserFormState, formData: FormData) {
  console.log("createTenantUser running");
  const validatedField = tenantUserFormSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    password: formData.get("password"),
    phoneNumber: formData.get("phoneNumber"),
    gender: formData.get("gender"),
    role: formData.get("role"),
    status: formData.get("status"),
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

  const id = formData.get("tenantId"); // Id Tenant

  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken");
    const refreshToken = cookieStore.get("refreshToken");

    await api.post(`/tenants/${id}/users`, validatedField.data, {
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

export async function deleteTenantUser(prevState: FormState, formData: FormData) {
  const tenantId = formData.get("tenantId");
  const id = formData.get("id"); // tenant user id

  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken");
    const refreshToken = cookieStore.get("refreshToken");

    await api.delete(`/tenants/${tenantId}/users/${id}`, {
      headers: {
        Cookie: `accessToken=${accessToken?.value}; refreshToken=${refreshToken?.value}`,
      },
    });

    return {
      status: "success",
    };
  } catch (error) {
    console.log(error);
    return {
      status: "error",
      errors: {
        ...prevState.errors,
        _form: [(error as Error).message],
      },
    };
  }
}
