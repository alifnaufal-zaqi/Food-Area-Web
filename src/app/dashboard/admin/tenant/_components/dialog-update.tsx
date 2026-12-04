import { TenantInput, updateTenantFormSchema, UpdateTenantInput } from "@/validations/tenant-validation";
import { FormTenant } from "./form-tenant";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { startTransition, useActionState, useEffect, useState } from "react";
import { updateTenant } from "../action";
import { INITIAL_TENANT_FORM } from "@/constants/tenant-constant";
import { Preview } from "@/types/general";
import { Dialog } from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";

export function DialogUpdateTenant({
  currentData,
  open,
  refetch,
  onOpenChange,
}: {
  currentData?: TenantInput & { id: string };
  open?: boolean;
  onOpenChange: (open: boolean) => void;
  refetch: () => void;
}) {
  const [preview, setPreview] = useState<Preview | undefined>(undefined);
  const form = useForm<UpdateTenantInput>({
    resolver: zodResolver(updateTenantFormSchema),
  });

  const [updateTenantState, updateTenantAction, updateTenantLoading] = useActionState(updateTenant, INITIAL_TENANT_FORM);

  const handleSubmit = form.handleSubmit(async (data) => {
    const formData = new FormData();
    formData.append("id", currentData?.id ?? "");
    Object.entries(data).forEach(([key, value]) => {
      if (key === "logo") {
        if (preview?.file) formData.append("logo", preview.file);
        return;
      }

      if (value) {
        formData.append(key, value);
      }
    });

    startTransition(() => {
      updateTenantAction(formData);
    });
  });

  useEffect(() => {
    if (updateTenantState.status === "error") {
      toast.add({ type: "error", title: "Gagal mengubah data tenant", description: updateTenantState.errors?._form?.[0] });
    }

    if (updateTenantState.status === "success") {
      toast.add({ type: "success", title: "Berhasil mengubah data tenant" });
      form.reset();
      setPreview(undefined);
      document.querySelector<HTMLButtonElement>('[data-state="open"]')?.click();
      refetch();
    }
  }, [updateTenantState]);

  useEffect(() => {
    if (currentData) {
      const { id, ...props } = currentData;
      Object.entries({ ...props }).forEach(([key, value]) => form.setValue(key as keyof typeof props, value));

      setPreview({
        file: undefined,
        displayUrl: currentData.logo as string,
      });
    }
  }, [currentData]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <FormTenant form={form} isLoading={updateTenantLoading} onSubmit={handleSubmit} type="Update" preview={preview} setPreview={setPreview} />
    </Dialog>
  );
}
