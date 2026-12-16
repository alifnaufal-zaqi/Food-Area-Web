import { INITIAL_MENU_FORM, INITIAL_STATE_MENU_FORM } from "@/constants/menu-constant";
import { OptionSelect, Preview } from "@/types/general";
import { menuFormSchema, MenuInput } from "@/validations/menu-validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { startTransition, useActionState, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { createMenu } from "../actions";
import { toast } from "@/components/ui/toast";
import { FormMenu } from "./form-menu";

export function DialogCreateMenu({ categories, refetch }: { categories: OptionSelect<string | null>[]; refetch: () => void }) {
  const [preview, setPreview] = useState<Preview | undefined>(undefined);

  const form = useForm<MenuInput>({
    resolver: zodResolver(menuFormSchema),
    defaultValues: INITIAL_MENU_FORM,
  });

  const [createMenuState, createMenuAction, createMenuLoading] = useActionState(createMenu, INITIAL_STATE_MENU_FORM);

  const handleSubmit = form.handleSubmit(async (data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => formData.append(key, key === "image" ? preview?.file ?? "" : value));

    startTransition(() => {
      createMenuAction(formData);
    });
  });

  useEffect(() => {
    if (createMenuState.status === "error") {
      toast.add({ type: "error", title: "Gagal membuat data tenant", description: createMenuState.errors?._form?.[0] });
    }

    if (createMenuState.status === "success") {
      toast.add({ type: "success", title: "Berhasil membuat data tenant" });
      form.reset();
      setPreview(undefined);
      document.querySelector<HTMLButtonElement>('[data-slot="dialog-close"]')?.click();
      refetch();
    }
  }, [createMenuState]);

  return (
    <FormMenu
      type="Create"
      form={form}
      categories={categories}
      isLoading={createMenuLoading}
      onSubmit={handleSubmit}
      preview={preview}
      setPreview={setPreview}
    />
  );
}
