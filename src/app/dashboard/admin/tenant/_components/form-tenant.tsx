import { FieldImage } from "@/components/commons/field-image";
import { FieldInput } from "@/components/commons/field-input";
import { FieldOption } from "@/components/commons/field-option";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import { TENANT_STATUS_CONSTANT } from "@/constants/tenant-constant";
import { Preview } from "@/types/general";
import { Loader2 } from "lucide-react";
import { FormEvent } from "react";
import { FieldValues, Path, UseFormReturn } from "react-hook-form";

export function FormTenant<T extends FieldValues>({
  form,
  isLoading,
  onSubmit,
  type,
  preview,
  setPreview,
}: {
  form: UseFormReturn<T>;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
  type: "Create" | "Update";
  preview?: Preview;
  setPreview: (preview: Preview) => void;
}) {
  return (
    <DialogContent className="sm:max-w-[425px] lg:max-w-xl">
      <DialogHeader>
        <DialogTitle>{type} Tenant</DialogTitle>
        <DialogDescription>{type === "Create" ? "Tambah tenant di sini" : "Buat perubahan tenant disini"}</DialogDescription>
      </DialogHeader>
      <form onSubmit={onSubmit} id="tenant-create-form" encType="multipart/form-data">
        <FieldGroup>
          <FieldInput form={form} name={"name" as Path<T>} htmlFor="name" id="name" label="Nama Tenant" placeholder="Masukan nama tenant disini" type="text" />
          <FieldInput
            form={form}
            name={"description" as Path<T>}
            htmlFor="description"
            id="description"
            label="Deskripsi Tenant"
            placeholder="Masukan deskripsi tenant disini"
            type="textarea"
          />
          <FieldInput
            form={form}
            name={"phoneNumber" as Path<T>}
            htmlFor="phone"
            id="phone"
            label="Nomor Telephone Tenant"
            placeholder="Masukan nomot telephone tenant disini"
            type="text"
          />
          <FieldOption
            form={form}
            htmlFor="status"
            id="status"
            label="Status"
            name={"status" as Path<T>}
            placeholder="Pilih status tenant"
            options={TENANT_STATUS_CONSTANT.filter((option) => option.value !== null)}
          />
          <FieldImage form={form} name={"logo" as Path<T>} label="Logo Tenant" preview={preview} setPreview={setPreview} />
        </FieldGroup>
      </form>
      <DialogFooter>
        <DialogClose render={<Button variant={"outline"} />}>Batal</DialogClose>
        <Button form="tenant-create-form" type="submit">
          {isLoading ? <Loader2 className="animate-spin" /> : type === "Create" ? "Buat" : "Edit"}
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}
