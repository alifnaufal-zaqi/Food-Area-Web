"use client";

import { INITIAL_STATE_TENANT_USER_FORM, INITIAL_TENANT_USER_FORM } from "@/constants/tenant-constant";
import { tenantUserFormSchema, TenantUserInput } from "@/validations/tenant-validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { startTransition, useActionState, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { createTenantUser } from "../action";
import { FormTenantUser } from "./form-tenant-user";
import { toast } from "@/components/ui/toast";

export function DialogCreate({ refetch, tenantId }: { refetch: () => void; tenantId: string }) {
  const form = useForm<TenantUserInput>({
    resolver: zodResolver(tenantUserFormSchema),
    defaultValues: INITIAL_TENANT_USER_FORM,
  });

  const [createTenantUserState, createTenanUserAction, createTenantUserLoading] = useActionState(createTenantUser, INITIAL_STATE_TENANT_USER_FORM);

  const handleSubmit = form.handleSubmit(async (data) => {
    const formData = new FormData();
    formData.append("tenantId", tenantId);
    Object.entries(data).forEach(([key, value]) => formData.append(key, value));

    startTransition(() => {
      createTenanUserAction(formData);
    });
  });

  useEffect(() => {
    if (createTenantUserState.status === "error") {
      toast.add({ type: "error", title: "Gagal membuat data tenant user", description: createTenantUserState.errors?._form?.[0] });
    }

    if (createTenantUserState.status === "success") {
      toast.add({ type: "success", title: "Berhasil membuat data tenant user" });
      form.reset();
      document.querySelector<HTMLButtonElement>('[data-slot="dialog-close"]')?.click();
      refetch();
    }
  }, [createTenantUserState]);

  return <FormTenantUser form={form} isLoading={createTenantUserLoading} onSubmit={handleSubmit} type="Create" />;
}
