"use client";

import { DropdownAction } from "@/components/commons/dropdown-action";
import { DataTableFeatures } from "@/configs/data-feature";
import { MenuCategory } from "@/types/category";
import { formatISODateTimeToLocaleDate } from "@/utils/date-formater";
import { createColumnHelper } from "@tanstack/react-table";
import { Pencil, Trash } from "lucide-react";

const columHelper = createColumnHelper<DataTableFeatures, MenuCategory>();

export function createColumnTableContentMenuCategory(onAction: ({ data, type }: { data: MenuCategory; type: "update" | "delete" }) => void) {
  return columHelper.columns([
    columHelper.display({
      header: "No",
      cell: ({ row }) => <p className="text-center">{row.index + 1}</p>,
    }),
    columHelper.accessor("name", {
      header: "Nama",
      cell: ({ row }) => {
        const category = row.original;
        return (
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold">{category.name}</h3>
            <p className="text-muted-foreground line-clamp-2 max-w-xl text-wrap">{category.description}</p>
          </div>
        );
      },
    }),
    columHelper.accessor("createdAt", {
      header: "Dibuat pada",
      cell: ({ row }) => {
        const category = row.original;
        return <p>{formatISODateTimeToLocaleDate(category.createdAt)}</p>;
      },
    }),
    columHelper.display({
      header: "Aksi",
      cell: ({ row }) => {
        const data = row.original;

        return (
          <DropdownAction
            actions={[
              {
                label: (
                  <span className="flex items-center gap-2">
                    <Pencil />
                    Edit
                  </span>
                ),
                action: () => onAction({ data, type: "update" }),
              },
              {
                label: (
                  <span className="flex items-center gap-2">
                    <Trash />
                    Hapus
                  </span>
                ),
                action: () => onAction({ data, type: "delete" }),
                variant: "destructive",
              },
            ]}
          />
        );
      },
    }),
  ]);
}
