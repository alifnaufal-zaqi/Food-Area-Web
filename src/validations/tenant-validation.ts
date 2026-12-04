import * as z from "zod";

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

export type TenantInput = z.infer<typeof tenantFormSchema>;
export type UpdateTenantInput = z.infer<typeof updateTenantFormSchema>;
