import { FormEvent } from "react";
import { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import { FieldInput } from "@/components/commons/field-input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export function FormCategoryMenu<T extends FieldValues>({
  form,
  isLoading,
  onSubmit,
  type,
}: {
  form: UseFormReturn<T>;
  isLoading: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  type: "Create" | "Update";
}) {
  return (
    <DialogContent className="sm:max-w-[425px] lg:max-w-xl">
      <DialogHeader>
        <DialogTitle>{type} Kategori Menu</DialogTitle>
        <DialogDescription>{type === "Create" ? "Tambah kategori di sini" : "Buat perubahan kategori disini"}</DialogDescription>
      </DialogHeader>
      <form onSubmit={onSubmit} id="category-menu-form" encType="multipart/form-data">
        <FieldGroup>
          <FieldInput
            form={form}
            name={"name" as Path<T>}
            htmlFor="name"
            id="name"
            label="Nama Kategori"
            placeholder="Masukan nama kategori disini"
            type="text"
          />
          <FieldInput
            form={form}
            name={"description" as Path<T>}
            htmlFor="description"
            id="description"
            label="Deskripsi Kategori Menu"
            placeholder="Masukan deskripsi kategori disini"
            type="textarea"
          />
        </FieldGroup>
      </form>
      <DialogFooter>
        <DialogClose render={<Button variant={"outline"} />}>Batal</DialogClose>
        <Button form="category-menu-form" type="submit">
          {isLoading ? <Loader2 className="animate-spin" /> : type === "Create" ? "Buat" : "Edit"}
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}
