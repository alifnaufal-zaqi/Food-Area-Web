import { startTransition, useActionState, useEffect } from "react";
import { deletCategoryMenu } from "../actions";
import { toast } from "@/components/ui/toast";
import { INITIAL_STATE_FORM } from "@/constants/general-constant";
import { DialogDelete } from "@/components/commons/dialog-delete";

export function DialogDeleteCategoryMenu({
  id,
  refetch,
  open,
  onOpenChange,
}: {
  id: string;
  refetch: () => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [deleteCategoryMenuState, deleteCategoryMenuAction, deleteCategoryMenuLoading] = useActionState(deletCategoryMenu, INITIAL_STATE_FORM);

  const handleSubmit = () => {
    const formData = new FormData();
    formData.append("id", id);

    startTransition(() => {
      deleteCategoryMenuAction(formData);
    });
  };

  useEffect(() => {
    if (deleteCategoryMenuState.status === "error") {
      toast.add({ type: "error", title: "Gagal membuat kategori menu baru", description: deleteCategoryMenuState.errors?._form?.[0] });
    }

    if (deleteCategoryMenuState.status === "success") {
      toast.add({ type: "success", title: "Berhasil membuat kategori menu baru" });
      document.querySelector<HTMLButtonElement>('[data-slot="dialog-close"]')?.click();
      refetch();
    }
  }, [deleteCategoryMenuState]);

  return <DialogDelete title="Kategori Menu" loading={deleteCategoryMenuLoading} onSubmit={handleSubmit} open={open} onOpenChange={onOpenChange} />;
}
