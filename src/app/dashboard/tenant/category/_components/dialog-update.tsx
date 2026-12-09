import { categoryMenuFormSchema, CategoryMenuInput } from "@/validations/category-menu-validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { startTransition, useActionState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { updateCategoryMenu } from "../actions";
import { INITIAL_STATE_CATEGORY_MENU_FORM } from "@/constants/category-menu";
import { toast } from "@/components/ui/toast";
import { FormCategoryMenu } from "./form-category";
import { Dialog } from "@/components/ui/dialog";

export function DialogUpdateCategoryMenu({
  currentData,
  refetch,
  open,
  onOpenChange,
}: {
  currentData?: CategoryMenuInput & { id: string };
  refetch: () => void;
  open?: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const form = useForm<CategoryMenuInput>({
    resolver: zodResolver(categoryMenuFormSchema),
  });

  const [updateCategoryMenuState, updateCategoryMenuAction, updateCategoryMenuLoading] = useActionState(updateCategoryMenu, INITIAL_STATE_CATEGORY_MENU_FORM);

  const handleSubmit = form.handleSubmit(async (data) => {
    const formData = new FormData();
    formData.append("id", currentData?.id ?? "");
    Object.entries(data).forEach(([key, value]) => formData.append(key, value));

    startTransition(() => {
      updateCategoryMenuAction(formData);
    });
  });

  useEffect(() => {
    if (currentData) {
      const { id, ...props } = currentData;
      Object.entries(props).forEach(([key, value]) => form.setValue(key as keyof typeof props, value));
    }
  }, [currentData]);

  useEffect(() => {
    if (updateCategoryMenuState.status === "error") {
      toast.add({ type: "error", title: "Gagal mengubah kategori menu", description: updateCategoryMenuState.errors?._form?.[0] });
    }

    if (updateCategoryMenuState.status === "success") {
      toast.add({ type: "success", title: "Berhasil mengubah kategori menu" });
      document.querySelector<HTMLButtonElement>('[data-slot="dialog-close"]')?.click();
      refetch();
    }
  }, [updateCategoryMenuState]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <FormCategoryMenu form={form} isLoading={updateCategoryMenuLoading} onSubmit={handleSubmit} type="Update" />
    </Dialog>
  );
}
