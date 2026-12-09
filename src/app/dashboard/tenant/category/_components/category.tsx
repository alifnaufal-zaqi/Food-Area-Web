"use client";

import { DataTable } from "@/components/commons/data-table";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { api } from "@/configs/axios/client";
import { useDataTable } from "@/hooks/use-data-table";
import { MenuCategory } from "@/types/category";
import { ApiResponse } from "@/types/general";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { createColumnTableContentMenuCategory } from "./column";
import { DialogCreateCategoryMenu } from "./dialog-create";
import { DialogUpdateCategoryMenu } from "./dialog-update";
import { DialogDeleteCategoryMenu } from "./dialog-delete";

export function CategoryMenuTenant() {
  const { search, handleSearch, pagination, setPagination } = useDataTable();
  const [selectionAction, setSelectedAction] = useState<{ data: MenuCategory; type: "update" | "delete" } | null>(null);
  const {
    data: categoryResponse,
    isLoading: categoryLoading,
    refetch: categoryRefetch,
  } = useQuery({
    queryKey: ["menu-category", search, pagination],
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<MenuCategory[]>>("/categories", {
        params: {
          page: pagination.pageIndex + 1,
          limit: pagination.pageSize,
          ...(search && { search }),
        },
      });

      return data;
    },
  });

  const handleOpenChange = (open: boolean) => {
    if (!open) setSelectedAction(null);
  };

  return (
    <div className="w-full">
      <div className="flex flex-col lg:flex-row mb-4 gap-2 justify-between w-full">
        <h1 className="text-2xl font-bold w-xl">Manajemen Tenant</h1>
        <div className="w-full flex gap-2 justify-end">
          <Input placeholder="Cari kategori menu berdasarkan nama" onChange={(event) => handleSearch(event.target.value)} />
          <Dialog>
            <DialogTrigger render={<Button />}>Buat</DialogTrigger>
            <DialogCreateCategoryMenu refetch={categoryRefetch} />
          </Dialog>
        </div>
      </div>
      <DataTable
        columns={createColumnTableContentMenuCategory(setSelectedAction)}
        data={categoryResponse?.data ?? []}
        loading={categoryLoading}
        pagination={pagination}
        setPagination={setPagination}
        total={categoryResponse?.meta?.total ?? 0}
      />
      <DialogUpdateCategoryMenu
        onOpenChange={handleOpenChange}
        open={selectionAction !== null && selectionAction.type === "update"}
        refetch={categoryRefetch}
        currentData={{ id: selectionAction?.data.id ?? "", name: selectionAction?.data.name ?? "", description: selectionAction?.data.description ?? "" }}
      />
      <DialogDeleteCategoryMenu
        id={selectionAction?.data.id ?? ""}
        refetch={categoryRefetch}
        open={selectionAction !== null && selectionAction.type === "delete"}
        onOpenChange={handleOpenChange}
      />
    </div>
  );
}
