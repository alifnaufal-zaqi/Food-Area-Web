import * as z from "zod";
import { registerFormSchema } from "./auth-validation";

export const tenantFormSchema = z.object({
  name: z.string().min(1, "Nama tenant tidak boleh kosong"),
  description: z.union([z.string(), z.optional(z.string())]),
  phoneNumber: z.string().min(1, "Nomor telephone tenant tidak boleh kosong"),
  status: z.union([z.enum(["ACTIVE", "INACTIVE"]), z.string().min(1, "Status tenant tidak boleh kosong")]),
  logo: z.union([z.instanceof(File), z.string().min(1, "Logo tenant tidak boleh kosong")]),
});

export const updateTenantFormSchema = z.object({
  name: z.string().min(1, "Nama tenant tidak boleh kosong"),
  description: z.union([z.string(), z.optional(z.string())]),
  phoneNumber: z.string().min(1, "Nomor telephone tenant tidak boleh kosong"),
  status: z.union([z.enum(["ACTIVE", "INACTIVE"]), z.string().min(1, "Status tenant tidak boleh kosong")]),
  logo: z.union([z.instanceof(File), z.string().min(1, "Logo tenant tidak boleh kosong")]).nullish(),
});

export const tenantUserFormSchema = z.object({
  ...registerFormSchema.shape,
  phoneNumber: z.string().max(15, "Nomor telephone tidak boleh melebihi 15"),
  gender: z.union([z.enum(["MALE", "FEMALE", "UNKNOWN"]), z.string().min(1, "Gender tidak boleh kosong")]),
  role: z.union([z.enum(["OWNER", "STAFF"]), z.string().min(1, "Role tidak boleh kosong")]),
  status: z.union([z.enum(["ACTIVE", "INACTIVE"]), z.string().min(1, "Status tidak boleh kosong")]),
});

export type TenantInput = z.infer<typeof tenantFormSchema>;
export type UpdateTenantInput = z.infer<typeof updateTenantFormSchema>;
export type TenantUserInput = z.infer<typeof tenantUserFormSchema>;
