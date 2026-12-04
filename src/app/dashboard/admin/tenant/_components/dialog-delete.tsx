"use client";

import { DialogDelete } from "@/components/commons/dialog-delete";
import { startTransition, useActionState, useEffect } from "react";
import { deleteTenant } from "../action";
import { INITIAL_STATE_FORM } from "@/constants/general-constant";
import { toast } from "@/components/ui/toast";

export function DialogDeleteTenant({
  id,
  refetch,
  open,
  onOpenChange,
}: {
  id: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  refetch: () => void;
}) {
  const [deleteTenantState, deleteTenantAction, deleteTenantLoading] = useActionState(deleteTenant, INITIAL_STATE_FORM);

  const handleSubmit = () => {
    const formData = new FormData();
    formData.append("id", id);

    startTransition(() => {
      deleteTenantAction(formData);
    });
  };

  useEffect(() => {
    if (deleteTenantState.status === "error") {
      toast.add({ type: "error", title: "Gagal menghapus tenant", description: deleteTenantState.errors?._form?.[0] });
    }

    if (deleteTenantState.status === "success") {
      toast.add({ type: "success", title: "Berhasil menghapus tenant" });
      refetch();
    }
  }, [deleteTenantState]);

  return <DialogDelete title="Tenant" open={open} loading={deleteTenantLoading} onSubmit={handleSubmit} onOpenChange={onOpenChange} />;
}
