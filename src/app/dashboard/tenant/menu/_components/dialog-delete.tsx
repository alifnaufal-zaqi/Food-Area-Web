import { startTransition, useActionState, useEffect } from "react";
import { deleteMenu } from "../actions";
import { INITIAL_STATE_FORM } from "@/constants/general-constant";
import { toast } from "@/components/ui/toast";
import { DialogDelete } from "@/components/commons/dialog-delete";

export function DialogDeleteMenu({
  id,
  open,
  onOpenChange,
  refetch,
}: {
  id: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  refetch: () => void;
}) {
  const [deleteMenuState, deleteMenuAction, deleteMenuLoading] = useActionState(deleteMenu, INITIAL_STATE_FORM);

  const handleSubmit = () => {
    const formData = new FormData();
    formData.append("id", id);

    startTransition(() => {
      deleteMenuAction(formData);
    });
  };

  useEffect(() => {
    if (deleteMenuState.status === "error") {
      toast.add({ type: "error", title: "Gagal menghapus menu", description: deleteMenuState.errors?._form?.[0] });
    }

    if (deleteMenuState.status === "success") {
      toast.add({ type: "success", title: "Berhasil menghapus menu" });
      refetch();
    }
  }, [deleteMenuState]);

  return <DialogDelete title="Menu" open={open} onOpenChange={onOpenChange} onSubmit={handleSubmit} loading={deleteMenuLoading} />;
}
