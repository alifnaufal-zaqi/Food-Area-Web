"use client";

import { INITIAL_STATE_TENANT_FORM, INITIAL_TENANT_FORM } from "@/constants/tenant-constant";
import { Preview } from "@/types/general";
import { tenantFormSchema, TenantInput } from "@/validations/tenant-validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { startTransition, useActionState, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { createTenant } from "../action";
import { FormTenant } from "./form-tenant";
import { toast } from "@/components/ui/toast";

export function DialogCreate({ refetch }: { refetch: () => void }) {
  const [preview, setPreview] = useState<Preview | undefined>(undefined);

  const form = useForm<TenantInput>({
    resolver: zodResolver(tenantFormSchema),
    defaultValues: INITIAL_TENANT_FORM,
  });

  const [createTenantState, createTenantAction, createTenantLoading] = useActionState(createTenant, INITIAL_STATE_TENANT_FORM);

  const handleSubmit = form.handleSubmit(async (data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => formData.append(key, key === "logo" ? preview!.file ?? "" : value));

    startTransition(() => {
      createTenantAction(formData);
    });
  });

  useEffect(() => {
    if (createTenantState.status === "error") {
      toast.add({ type: "error", title: "Gagal membuat data tenant", description: createTenantState.errors?._form?.[0] });
    }

    if (createTenantState.status === "success") {
      toast.add({ type: "success", title: "Berhasil membuat data tenant" });
      form.reset();
      setPreview(undefined);
      document.querySelector<HTMLButtonElement>('[data-state="open"]')?.click();
      refetch();
    }
  }, [createTenantState]);

  return <FormTenant form={form} isLoading={createTenantLoading} onSubmit={handleSubmit} preview={preview} setPreview={setPreview} type="Create" />;
}
