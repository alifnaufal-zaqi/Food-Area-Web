import { FieldInput } from "@/components/commons/field-input";
import { FieldOption } from "@/components/commons/field-option";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import { TENANT_USER_GENDER_CONSTANT, TENANT_USER_ROLE_CONSTANT, TENANT_USER_STATUS_CONSTANT } from "@/constants/tenant-constant";
import { Loader2 } from "lucide-react";
import { FormEvent } from "react";
import { FieldValues, Path, UseFormReturn } from "react-hook-form";

export function FormTenantUser<T extends FieldValues>({
  form,
  isLoading,
  onSubmit,
  type,
}: {
  form: UseFormReturn<T>;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
  type: "Create" | "Update";
}) {
  return (
    <DialogContent className="sm:max-w-[425px] lg:max-w-xl">
      <DialogHeader>
        <DialogTitle>{type} Tenant User</DialogTitle>
        <DialogDescription>{type === "Create" ? "Tambah tenant user di sini" : "Buat perubahan tenant user disini"}</DialogDescription>
      </DialogHeader>
      <form onSubmit={onSubmit} id="tenant-user-create-form">
        <FieldGroup className="grid grid-cols-2 gap-y-4 gap-x-6">
          <FieldInput form={form} name={"email" as Path<T>} htmlFor="email" id="email" label="Email" placeholder="Masukan email disini" type="email" />
          <FieldInput form={form} name={"password" as Path<T>} htmlFor="password" id="password" label="Password" placeholder="*****" type="password" />
          <FieldInput
            form={form}
            name={"firstName" as Path<T>}
            htmlFor="firstName"
            id="firstName"
            label="Nama depan"
            placeholder="Masukan nama depan disini"
            type="text"
          />
          <FieldInput
            form={form}
            name={"lastName" as Path<T>}
            htmlFor="lastName"
            id="lastName"
            label="Nama belakang"
            placeholder="Masukan nama belakang disini"
            type="text"
          />
          <FieldInput
            form={form}
            name={"phoneNumber" as Path<T>}
            htmlFor="phoneNumber"
            id="phoneNumber"
            label="Nomor Telephone"
            placeholder="Masukan nomor telephone disini"
            type="tel"
          />
          <FieldOption
            form={form}
            htmlFor="gender"
            id="gender"
            label="Jenis Kelamin"
            name={"gender" as Path<T>}
            placeholder="Pilih jenis kelamin"
            options={TENANT_USER_GENDER_CONSTANT}
          />
          <FieldOption
            form={form}
            htmlFor="status"
            id="status"
            label="Status"
            name={"status" as Path<T>}
            placeholder="Pilih status tenant user"
            options={TENANT_USER_STATUS_CONSTANT.filter((status) => status.value !== null)}
          />
          <FieldOption
            form={form}
            htmlFor="role"
            id="role"
            label="Role"
            name={"role" as Path<T>}
            placeholder="Pilih role tenant user"
            options={TENANT_USER_ROLE_CONSTANT.filter((role) => role.value !== null)}
          />
        </FieldGroup>
      </form>
      <DialogFooter>
        <DialogClose render={<Button variant={"outline"} />}>Batal</DialogClose>
        <Button form="tenant-user-create-form" type="submit">
          {isLoading ? <Loader2 className="animate-spin" /> : type === "Create" ? "Buat" : "Edit"}
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}
