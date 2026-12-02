import { HTMLInputTypeAttribute } from "react";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Controller, ControllerFieldState, ControllerRenderProps, FieldValues, Path, UseFormReturn } from "react-hook-form";
import { Textarea } from "../ui/textarea";

export function FieldInput<T extends FieldValues>({
  id,
  name,
  label,
  htmlFor,
  type,
  placeholder,
  form,
}: {
  name: Path<T>;
  label: string;
  htmlFor: string;
  id: string;
  type: HTMLInputTypeAttribute | "textarea";
  placeholder: string;
  form: UseFormReturn<T>;
}) {
  return (
    <Controller
      name={name}
      control={form.control}
      render={({ field, fieldState }) => (
        <Field className="flex flex-col gap-2" data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={htmlFor}>{label}</FieldLabel>
          {type === "textarea" ? (
            <Textarea {...field} id={id} placeholder={placeholder} aria-invalid={fieldState.invalid} className="resize-none" autoComplete="off" />
          ) : (
            <Input {...field} id={id} type={type} placeholder={placeholder} aria-invalid={fieldState.invalid} autoComplete="off" />
          )}
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}
