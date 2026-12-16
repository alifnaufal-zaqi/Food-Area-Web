import * as z from "zod";

export const menuFormSchema = z.object({
  name: z.string().min(1, "Nama menu tidak boleh kosong"),
  description: z.string().optional(),
  category: z.uuid().min(1, "Kategori menu tidak boleh kosong"),
  price: z.string().min(1, "Harga menu tidak boleh kosong"),
  stock: z.string().min(0, "Stok menu tidak boleh kurang dari nol"),
  isAvailable: z.string().min(1, "Ketersediaan menu tidak boleh kosong"),
  image: z.union([z.instanceof(File), z.string().min(1, "Gambar menu tidak boleh kosong")]),
});

export const updateMenuFormSchema = z.object({
  ...menuFormSchema.shape,
  image: z.union([z.instanceof(File), z.string().min(1, "Gambar menu tidak boleh kosong")]).nullish(),
});

export type MenuInput = z.infer<typeof menuFormSchema>;
export type UpdateMenuInput = z.infer<typeof updateMenuFormSchema>;
