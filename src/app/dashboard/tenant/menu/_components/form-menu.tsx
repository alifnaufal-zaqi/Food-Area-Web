import { FieldImage } from "@/components/commons/field-image";
import { FieldInput } from "@/components/commons/field-input";
import { FieldOption } from "@/components/commons/field-option";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import { MENU_AVAILABILITY_FILTER } from "@/constants/menu-constant";
import { OptionSelect, Preview } from "@/types/general";
import { Loader2 } from "lucide-react";
import { FormEvent } from "react";
import { FieldValues, Path, UseFormReturn } from "react-hook-form";

export function FormMenu<T extends FieldValues>({
  form,
  onSubmit,
  isLoading,
  type,
  categories,
  preview,
  setPreview,
}: {
  form: UseFormReturn<T>;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
  type: "Create" | "Update";
  categories: OptionSelect<string | null>[];
  preview?: Preview;
  setPreview: (preview: Preview) => void;
}) {
  return (
    <DialogContent className="sm:max-w-[425px] lg:max-w-xl">
      <DialogHeader>
        <DialogTitle>{type} Menu</DialogTitle>
        <DialogDescription>{type === "Create" ? "Tambah menu disini" : "Buat perubahan menu disini"}</DialogDescription>
      </DialogHeader>
      <form id="menu-form" onSubmit={onSubmit} encType="multipart/form-data">
        <FieldGroup>
          <FieldInput form={form} name={"name" as Path<T>} htmlFor="name" id="name" label="Nama Menu" placeholder="Masukan nama menu disini" type="text" />
          <FieldInput
            form={form}
            name={"description" as Path<T>}
            htmlFor="description"
            id="description"
            label="Deskripsi Menu"
            placeholder="Masukan deskripsi menu disini"
            type="textarea"
          />
          <FieldOption
            form={form}
            name={"category" as Path<T>}
            htmlFor="category"
            id="category"
            label="Kategori Menu"
            placeholder="Pilih kategori menu disini"
            options={categories.filter((category) => category.value !== null)}
          />
          <div className="flex gap-2">
            <FieldInput
              form={form}
              name={"price" as Path<T>}
              htmlFor="price"
              id="price"
              label="Harga Menu"
              placeholder="Masukan harga menu disini"
              type="number"
            />
            <FieldInput
              form={form}
              name={"stock" as Path<T>}
              htmlFor="stock"
              id="stock"
              label="Stok Menu"
              placeholder="Masukan stok menu disini"
              type="number"
            />
          </div>
          <FieldOption
            form={form}
            name={"isAvailable" as Path<T>}
            htmlFor="availability"
            id="availability"
            label="Ketersediaan Menu"
            placeholder="Pilih ketersediaan menu disini"
            options={MENU_AVAILABILITY_FILTER.filter((menuAvailability) => menuAvailability.value !== null).map((menuAvailability) => ({
              ...menuAvailability,
              value: String(menuAvailability.value),
            }))}
          />
          <FieldImage form={form} name={"image" as Path<T>} label="Gambar Menu" preview={preview} setPreview={setPreview} />
        </FieldGroup>
      </form>
      <DialogFooter>
        <DialogClose render={<Button variant={"outline"} />}>Batal</DialogClose>
        <Button type="submit" form="menu-form">
          {isLoading ? <Loader2 className="animate-spin" /> : type === "Create" ? "Buat" : "Edit"}
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}
