import { DropdownAction } from "@/components/commons/dropdown-action";
import { Badge } from "@/components/ui/badge";
import { DataTableFeatures } from "@/configs/data-feature";
import { TenantUser } from "@/types/tenant";
import { createColumnHelper } from "@tanstack/react-table";
import { cn } from "cn";
import { Trash } from "lucide-react";
import Image from "next/image";

const columHelper = createColumnHelper<DataTableFeatures, TenantUser>();

export function createColumnTableContentTenantUser(onAction: (data: TenantUser) => void) {
  return columHelper.columns([
    columHelper.display({
      header: "No",
      cell: ({ row }) => <p>{row.index + 1}</p>,
    }),
    columHelper.accessor("photoProfileUrl", {
      header: "Profile",
      cell: ({ row }) => {
        const tenantUser = row.original;
        return <Image src={tenantUser.photoProfileUrl} alt={tenantUser.fullName} width={48} height={48} className="mt-1 w-12 h-12 object-cover rounded-full" />;
      },
    }),
    columHelper.accessor("fullName", {
      header: "Nama Lengkap",
    }),
    columHelper.accessor("email", {
      header: "Email",
    }),
    columHelper.accessor("role", {
      header: "Role",
      cell: ({ row }) => (
        <Badge
          className={cn({
            "bg-primary": row.original.role === "OWNER",
            "bg-secondary": row.original.role === "STAFF",
          })}
        >
          {row.original.role.toLowerCase()}
        </Badge>
      ),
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
                    <Trash />
                    Hapus
                  </span>
                ),
                action: () => onAction(data),
                variant: "destructive",
              },
            ]}
          />
        );
      },
    }),
  ]);
}
