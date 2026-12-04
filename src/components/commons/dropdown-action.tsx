import { ReactNode } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "../ui/button";
import { EllipsisVertical } from "lucide-react";
import { DataTableAction } from "@/types/data-table";

export function DropdownAction({ actions }: { actions: DataTableAction[] }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant={"ghost"} />}>
        <EllipsisVertical />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {actions.map((action, index) => (
          <DropdownMenuItem key={`action-${index}`} variant={action.variant ?? "default"} onClick={action.action}>
            {action.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
