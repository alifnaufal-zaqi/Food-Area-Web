import { DropdownAction } from "@/components/commons/dropdown-action";
import { Badge } from "@/components/ui/badge";
import { DataTableFeatures } from "@/configs/data-feature";
import { Menu } from "@/types/menu";
import { createColumnHelper } from "@tanstack/react-table";
import { cn } from "cn";
import { Eye, Pencil, Trash } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const columnHelper = createColumnHelper<DataTableFeatures, Menu>();

export function createColumnTableContentMenu(onAction: ({ data, type }: { data: Menu; type: "update" | "delete" }) => void) {
  return columnHelper.columns([
    columnHelper.display({
      header: "No",
      cell: ({ row }) => <p>{row.index + 1}</p>,
    }),
    columnHelper.accessor("imageUrl", {
      header: "Gambar",
      cell: ({ row }) => {
        const menu = row.original;
        return <Image src={menu.imageUrl} alt={menu.name} width={48} height={48} className="rounded-md" />;
      },
    }),
    columnHelper.display({
      header: "Nama Menu",
      cell: ({ row }) => {
        const menu = row.original;

        return (
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold">{menu.name}</h3>
            {menu.description && <p className="text-muted-foreground max-w-64 line-clamp-3 text-wrap">{menu.description}</p>}
          </div>
        );
      },
    }),
    columnHelper.accessor("category", {
      header: "Kategori Menu",
      cell: ({ row }) => {
        const menu = row.original;
        return <Badge variant={"secondary"}>{menu.category}</Badge>;
      },
    }),
    columnHelper.accessor("price", { header: "Harga" }),
    columnHelper.accessor("stock", { header: "Stok" }),
    columnHelper.accessor("isAvailable", {
      header: "Ketersediaan",
      cell: ({ row }) => {
        const menu = row.original;
        return (
          <Badge
            className={cn({
              "bg-green-600": menu.isAvailable,
              "bg-red-600": !menu.isAvailable,
            })}
          >
            {menu.isAvailable ? "Tersedia" : "Tidak tersedia"}
          </Badge>
        );
      },
    }),
    columnHelper.display({
      header: "Aksi",
      cell: ({ row }) => {
        const menu = row.original;

        return (
          <DropdownAction
            actions={[
              {
                label: (
                  <Link href={`/dashboard/admin/menu/${menu.id}`}>
                    <span className="flex items-center gap-2">
                      <Eye />
                      Detail
                    </span>
                  </Link>
                ),
              },
              {
                label: (
                  <span className="flex items-center gap-2">
                    <Pencil />
                    Edit
                  </span>
                ),
                action: () => onAction({ data: menu, type: "update" }),
              },
              {
                label: (
                  <span className="flex items-center gap-2">
                    <Trash />
                    Hapus
                  </span>
                ),
                action: () => onAction({ data: menu, type: "delete" }),
                variant: "destructive",
              },
            ]}
          />
        );
      },
    }),
  ]);
}
