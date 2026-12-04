import { Controller, FieldValues, Path, UseFormReturn } from "react-hook-form";
import { Input } from "../ui/input";
import { getDataImage } from "@/utils/get-data-image";
import { Preview } from "@/types/general";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { FileImage } from "lucide-react";

export function FieldImage<T extends FieldValues>({
  form,
  name,
  label,
  preview,
  setPreview,
}: {
  form: UseFormReturn<T>;
  name: Path<T>;
  label: string;
  preview?: Preview;
  setPreview?: (preview: Preview) => void;
}) {
  return (
    <Controller
      name={name}
      control={form.control}
      render={({ field, fieldState }) => (
        <Field className="flex flex-col gap-2" data-invalid={fieldState.invalid}>
          <FieldLabel>{label}</FieldLabel>
          <div className="flex items-center gap-2">
            <Avatar className="h-9 w-9 rounded-lg">
              <AvatarImage src={preview?.displayUrl} alt="preview" className="object-cover" />
              <AvatarFallback className="rounded-lg">
                <FileImage className="w-4 h-4" />
              </AvatarFallback>
            </Avatar>
            <Input
              type="file"
              name={field.name}
              ref={field.ref}
              onBlur={field.onBlur}
              disabled={field.disabled}
              onChange={async (event) => {
                const { displayUrl, file } = getDataImage(event);
                field.onChange(file);

                if (file) {
                  setPreview?.({ file, displayUrl });
                }
              }}
            />
          </div>
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}
