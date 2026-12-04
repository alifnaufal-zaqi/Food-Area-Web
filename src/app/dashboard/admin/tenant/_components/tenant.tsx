"use client";

import { DataTable } from "@/components/commons/data-table";
import { Tenant } from "@/types/tenant";
import { useState } from "react";
import { createColumnTableContentTenant } from "./column";
import { Input } from "@/components/ui/input";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useDataTable } from "@/hooks/use-data-table";
import { Select, SelectValue, SelectTrigger, SelectContent, SelectGroup, SelectItem } from "@/components/ui/select";
import { TENANT_STATUS_CONSTANT } from "@/constants/tenant-constant";
import { DialogCreate } from "./dialog-create";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/configs/axios/client";
import { toast } from "@/components/ui/toast";
import { ApiResponse } from "@/types/general";
import { DialogDeleteTenant } from "./dialog-delete";
import { DialogUpdateTenant } from "./dialog-update";

export function TenantManagement() {
  const [status, setStatus] = useState<"ACTIVE" | "INACTIVE" | null>(null);
  const [selectedAction, setSelectedAction] = useState<{ data: Tenant; type: "update" | "delete" | "detail" } | null>(null);
  const { search, handleSearch, pagination, setPagination } = useDataTable();
  const {
    data: responseTenant,
    isLoading: loadingResponseTenant,
    refetch: refetchTenant,
  } = useQuery({
    queryKey: ["tenants", pagination, search, status],
    queryFn: async () => {
      try {
        const { data } = await api.get<ApiResponse<Tenant[]>>("/tenants", {
          params: {
            page: pagination.pageIndex + 1,
            limit: pagination.pageSize,
            ...(search && { search }),
            ...(status && { status }),
          },
        });

        return data;
      } catch (error) {
        toast.add({ type: "error", title: "Gagal mengambil data tenant", description: (error as Error).message });
      }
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
          <Input placeholder="Search by name or category" onChange={(event) => handleSearch(event.target.value)} />
          <Select onValueChange={(value) => setStatus(value as typeof status)} items={TENANT_STATUS_CONSTANT} defaultValue={null}>
            <SelectTrigger>
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {TENANT_STATUS_CONSTANT.map((status) => (
                  <SelectItem key={status.value} value={status.value}>
                    {status.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Dialog>
            <DialogTrigger render={<Button variant={"outline"} />}>Create</DialogTrigger>
            <DialogCreate refetch={refetchTenant} />
          </Dialog>
        </div>
      </div>
      <DataTable
        columns={createColumnTableContentTenant(setSelectedAction)}
        data={responseTenant?.data ?? []}
        loading={loadingResponseTenant}
        pagination={pagination}
        setPagination={setPagination}
        total={responseTenant?.meta?.total ?? 0}
      />
      <DialogDeleteTenant
        id={selectedAction?.data.id ?? ""}
        open={selectedAction !== null && selectedAction.type === "delete"}
        onOpenChange={handleOpenChange}
        refetch={refetchTenant}
      />
      <DialogUpdateTenant
        open={selectedAction !== null && selectedAction.type === "update"}
        onOpenChange={handleOpenChange}
        refetch={refetchTenant}
        currentData={{
          id: selectedAction?.data.id ?? "",
          name: selectedAction?.data.name ?? "",
          description: selectedAction?.data.description ?? "",
          phoneNumber: selectedAction?.data.phoneNumber ?? "",
          status: selectedAction?.data.status ?? "",
          logo: selectedAction?.data.logoUrl ?? new File([], selectedAction?.data.logoUrl as string),
        }}
      />
    </div>
  );
}
