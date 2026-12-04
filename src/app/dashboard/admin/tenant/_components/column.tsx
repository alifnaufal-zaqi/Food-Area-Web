"use client";

import { createColumnHelper } from "@tanstack/react-table";
import { DataTableFeatures } from "../../../../../configs/data-feature";
import { Tenant } from "@/types/tenant";
import Image from "next/image";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { EllipsisVertical, Eye, Pencil, Trash } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "cn";
import { DropdownAction } from "@/components/commons/dropdown-action";

const columHelper = createColumnHelper<DataTableFeatures, Tenant>();

export function createColumnTableContentTenant(onAction: ({ data, type }: { data: Tenant; type: "update" | "delete" | "detail" }) => void) {
  return columHelper.columns([
    columHelper.display({
      header: "No",
      cell: ({ row }) => <p>{row.index + 1}</p>,
    }),
    columHelper.accessor("logoUrl", {
      header: "Logo",
      cell: ({ row }) => {
        const tenant = row.original;
        return (
          <Card className="p-1 w-fit h-fit">
            <Image src={tenant.logoUrl} alt={tenant.name} width={48} height={48} className="mt-1 w-12 h-12 object-cover" />
          </Card>
        );
      },
    }),
    columHelper.accessor("name", {
      header: "Nama",
      cell: ({ row }) => {
        const tenant = row.original;

        return (
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold">{tenant.name}</h3>
            <p className="text-muted-foreground max-w-64 line-clamp-2 text-wrap">{tenant.description}</p>
          </div>
        );
      },
    }),
    columHelper.accessor("phoneNumber", {
      header: "Nomor Telephone",
    }),
    columHelper.accessor("status", {
      header: "Status",
      cell: ({ row }) => (
        <Badge
          className={cn({
            "bg-green-600": row.original.status === "ACTIVE",
            "bg-red-600": row.original.status === "INACTIVE",
          })}
        >
          {row.original.status.toLowerCase()}
        </Badge>
      ),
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
                    <Eye />
                    Detail
                  </span>
                ),
                action: () => onAction({ data, type: "detail" }),
              },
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
