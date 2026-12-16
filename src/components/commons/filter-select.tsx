import { Select, SelectValue, SelectTrigger, SelectContent, SelectGroup, SelectItem } from "@/components/ui/select";

export function FilterSelect<T>({
  items,
  placeholder,
  defaultValue,
  onValueChange,
}: {
  items: { label: string; value: T }[];
  placeholder: string;
  defaultValue: string | null;
  onValueChange: (value: T) => void;
}) {
  return (
    <Select onValueChange={(value) => onValueChange(value as T)} items={items} defaultValue={defaultValue}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {items.map((item, index) => (
            <SelectItem key={index} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
