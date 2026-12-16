import { FormMenu } from "./form-menu";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { startTransition, useActionState, useEffect, useState } from "react";
import { updateMenu } from "../actions";
import { OptionSelect, Preview } from "@/types/general";
import { Dialog } from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import { INITIAL_STATE_MENU_FORM } from "@/constants/menu-constant";
import { updateMenuFormSchema, UpdateMenuInput } from "@/validations/menu-validation";

export function DialogUpdateMenu({
  currentData,
  categories,
  open,
  refetch,
  onOpenChange,
}: {
  currentData?: UpdateMenuInput & { id: string };
  categories: OptionSelect<string | null>[];
  open?: boolean;
  onOpenChange: (open: boolean) => void;
  refetch: () => void;
}) {
  const [preview, setPreview] = useState<Preview | undefined>(undefined);
  const form = useForm<UpdateMenuInput>({
    resolver: zodResolver(updateMenuFormSchema),
  });

  const [updateMenuState, updateMenuAction, updateMenuLoading] = useActionState(updateMenu, INITIAL_STATE_MENU_FORM);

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
      updateMenuAction(formData);
    });
  });

  useEffect(() => {
    if (updateMenuState.status === "error") {
      toast.add({ type: "error", title: "Gagal mengubah data menu", description: updateMenuState.errors?._form?.[0] });
    }

    if (updateMenuState.status === "success") {
      toast.add({ type: "success", title: "Berhasil mengubah data menu" });
      form.reset();
      setPreview(undefined);
      document.querySelector<HTMLButtonElement>('[data-slot="dialog-close"]')?.click();
      refetch();
    }
  }, [updateMenuState]);

  useEffect(() => {
    if (currentData) {
      const { id, ...props } = currentData;
      Object.entries({ ...props }).forEach(([key, value]) => form.setValue(key as keyof typeof props, value));

      setPreview({
        file: undefined,
        displayUrl: currentData.image as string,
      });
    }
  }, [currentData]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <FormMenu
        form={form}
        categories={categories}
        isLoading={updateMenuLoading}
        onSubmit={handleSubmit}
        type="Update"
        preview={preview}
        setPreview={setPreview}
      />
    </Dialog>
  );
}
