import { useForm } from "react-hook-form";
import { FormCategoryMenu } from "./form-category";
import { categoryMenuFormSchema, CategoryMenuInput } from "@/validations/category-menu-validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { INITIAL_CATEGORY_MENU_FORM, INITIAL_STATE_CATEGORY_MENU_FORM } from "@/constants/category-menu";
import { startTransition, useActionState, useEffect } from "react";
import { createCategoryMenu } from "../actions";
import { toast } from "@/components/ui/toast";

export function DialogCreateCategoryMenu({ refetch }: { refetch: () => void }) {
  const form = useForm<CategoryMenuInput>({
    resolver: zodResolver(categoryMenuFormSchema),
    defaultValues: INITIAL_CATEGORY_MENU_FORM,
  });

  const [createCategoryMenuState, createCategoryMenuAction, createCategoryMenuLoading] = useActionState(createCategoryMenu, INITIAL_STATE_CATEGORY_MENU_FORM);

  const handleSubmit = form.handleSubmit(async (data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => formData.append(key, value));

    startTransition(() => {
      createCategoryMenuAction(formData);
    });
  });

  useEffect(() => {
    if (createCategoryMenuState.status === "error") {
      toast.add({ type: "error", title: "Gagal membuat kategori menu baru", description: createCategoryMenuState.errors?._form?.[0] });
    }

    if (createCategoryMenuState.status === "success") {
      toast.add({ type: "success", title: "Berhasil membuat kategori menu baru" });
      document.querySelector<HTMLButtonElement>('[data-slot="dialog-close"]')?.click();
      refetch();
    }
  }, [createCategoryMenuState]);

  return <FormCategoryMenu form={form} isLoading={createCategoryMenuLoading} onSubmit={handleSubmit} type="Create" />;
}
