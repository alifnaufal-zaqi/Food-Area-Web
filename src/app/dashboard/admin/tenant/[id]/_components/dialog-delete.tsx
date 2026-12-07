"use client";

import { DialogDelete } from "@/components/commons/dialog-delete";
import { startTransition, useActionState, useEffect } from "react";
import { deleteTenantUser } from "../action";
import { INITIAL_STATE_FORM } from "@/constants/general-constant";
import { toast } from "@/components/ui/toast";

export function DialogDeleteTenantUser({
  id,
  tenantId,
  refetch,
  open,
  onOpenChange,
}: {
  id: string;
  tenantId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  refetch: () => void;
}) {
  const [deleteTenantUserState, deleteTenantUserAction, deleteTenantUserLoading] = useActionState(deleteTenantUser, INITIAL_STATE_FORM);

  const handleSubmit = () => {
    const formData = new FormData();
    formData.append("tenantId", tenantId);
    formData.append("id", id); // tenant user id

    startTransition(() => {
      deleteTenantUserAction(formData);
    });
  };

  useEffect(() => {
    if (deleteTenantUserState.status === "error") {
      toast.add({ type: "error", title: "Gagal menghapus tenant user", description: deleteTenantUserState.errors?._form?.[0] });
    }

    if (deleteTenantUserState.status === "success") {
      toast.add({ type: "success", title: "Berhasil menghapus tenant user" });
      refetch();
    }
  }, [deleteTenantUserState]);

  return <DialogDelete title="Tenant User" open={open} loading={deleteTenantUserLoading} onSubmit={handleSubmit} onOpenChange={onOpenChange} />;
}
