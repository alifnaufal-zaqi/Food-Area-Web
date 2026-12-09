import * as z from "zod";

export const categoryMenuFormSchema = z.object({
  name: z.string().min(1, "Nama kategori tidak boleh kosong"),
  description: z.optional(z.string()),
});

export type CategoryMenuInput = z.infer<typeof categoryMenuFormSchema>;
