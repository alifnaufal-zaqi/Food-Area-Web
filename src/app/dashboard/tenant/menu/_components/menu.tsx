"use client";

import { DataTable } from "@/components/commons/data-table";
import { FilterSelect } from "@/components/commons/filter-select";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { createColumnTableContentMenu } from "./column";
import { useState } from "react";
import { Menu } from "@/types/menu";
import { useDataTable } from "@/hooks/use-data-table";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/configs/axios/client";
import { ApiResponse } from "@/types/general";
import { MenuCategory } from "@/types/category";
import { MENU_AVAILABILITY_FILTER } from "@/constants/menu-constant";
import { DialogCreateMenu } from "./dialog-create";
import { DialogDeleteMenu } from "./dialog-delete";
import { DialogUpdateMenu } from "./dialog-update";

export function MenuManagement() {
  const [selectedAction, setSelectedAction] = useState<{ data: Menu; type: "update" | "delete" } | null>(null);
  const [menuCategory, setMenuCategory] = useState<string | null>(null);
  const [menuAvailability, setMenuAvailability] = useState<boolean | null>(null);
  const { search, handleSearch, pagination, setPagination } = useDataTable();

  const { data: categories } = useQuery({
    queryKey: ["menu-categories"],
    queryFn: async () => {
      const { data: responseMenuCategory } = await api.get<ApiResponse<MenuCategory[]>>("/categories", {
        params: {
          limit: 99999,
        },
      });

      return [
        {
          label: "Semua",
          value: null,
        },
        ...(responseMenuCategory.data?.map((category) => ({
          label: category.name,
          value: category.id,
        })) ?? []),
      ];
    },
  });
  const {
    data: menu,
    isLoading: menuLoading,
    refetch: menuRefetch,
  } = useQuery({
    queryKey: ["menus", pagination, menuCategory, menuAvailability, search],
    queryFn: async () => {
      const { data: responseMenu } = await api.get<ApiResponse<Menu[]>>("/menus", {
        params: {
          page: pagination.pageIndex + 1,
          limit: pagination.pageSize,
          ...(search && { search }),
          ...(menuCategory && { category: menuCategory }),
          ...(menuAvailability !== null && { availability: menuAvailability }),
        },
      });

      return responseMenu;
    },
  });

  const handleOpenChange = (open: boolean) => {
    if (!open) setSelectedAction(null);
  };

  return (
    <div className="w-full">
      <div className="flex flex-col lg:flex-row mb-4 gap-2 justify-between w-full">
        <h1 className="text-2xl font-bold w-xl">Manajemen Menu</h1>
        <div className="flex items-center gap-2">
          <Input placeholder="Cari menu berdasarkan nama" onChange={(event) => handleSearch(event.target.value)} />
          <FilterSelect placeholder="Kategori Menu" items={categories ?? []} defaultValue={null} onValueChange={setMenuCategory} />
          <FilterSelect placeholder="Ketersediaan Menu" items={MENU_AVAILABILITY_FILTER} defaultValue={null} onValueChange={setMenuAvailability} />
          <Dialog>
            <DialogTrigger render={<Button />}>Buat Menu</DialogTrigger>
            <DialogCreateMenu categories={categories ?? []} refetch={menuRefetch} />
          </Dialog>
        </div>
      </div>
      <DataTable
        columns={createColumnTableContentMenu(setSelectedAction)}
        data={menu?.data ?? []}
        loading={menuLoading}
        pagination={pagination}
        setPagination={setPagination}
        total={menu?.meta?.total ?? 0}
      />
      <DialogUpdateMenu
        categories={categories ?? []}
        open={selectedAction !== null && selectedAction.type === "update"}
        onOpenChange={handleOpenChange}
        refetch={menuRefetch}
        currentData={{
          id: selectedAction?.data.id ?? "",
          name: selectedAction?.data.name ?? "",
          description: selectedAction?.data.description ?? "",
          category: categories?.find((category) => category.label === selectedAction?.data.category)?.value ?? "",
          price: String(selectedAction?.data.price ?? ""),
          stock: String(selectedAction?.data.stock ?? ""),
          isAvailable: String(selectedAction?.data.isAvailable ?? ""),
          image: selectedAction?.data.imageUrl ?? new File([], selectedAction?.data.imageUrl as string),
        }}
      />
      <DialogDeleteMenu
        id={selectedAction?.data.id ?? ""}
        open={selectedAction !== null && selectedAction.type === "delete"}
        onOpenChange={handleOpenChange}
        refetch={menuRefetch}
      />
    </div>
  );
}
