import { HTMLInputTypeAttribute } from "react";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Controller, ControllerFieldState, ControllerRenderProps, FieldValues, Path, UseFormReturn } from "react-hook-form";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { OptionSelect } from "@/types/general";

export function FieldOption<T extends FieldValues>({
  id,
  name,
  label,
  htmlFor,
  placeholder,
  form,
  options,
}: {
  name: Path<T>;
  label: string;
  htmlFor: string;
  id: string;
  placeholder: string;
  form: UseFormReturn<T>;
  options: OptionSelect[];
}) {
  return (
    <Controller
      name={name}
      control={form.control}
      render={({ field, fieldState }) => (
        <Field className="flex flex-col gap-2" data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={htmlFor}>{label}</FieldLabel>
          <Select {...field} id={id} items={options} onValueChange={field.onChange}>
            <SelectTrigger>
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}
