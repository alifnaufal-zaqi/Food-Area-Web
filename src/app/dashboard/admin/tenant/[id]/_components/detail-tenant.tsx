"use client";

import { DataTable } from "@/components/commons/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tenant, TenantUser } from "@/types/tenant";
import { cn } from "cn";
import { ArrowLeft, PhoneCall } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { createColumnTableContentTenantUser } from "./column";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDataTable } from "@/hooks/use-data-table";
import { api } from "@/configs/axios/client";
import { ApiResponse } from "@/types/general";
import { toast } from "@/components/ui/toast";
import { Input } from "@/components/ui/input";
import { FilterSelect } from "@/components/commons/filter-select";
import { TENANT_USER_ROLE_CONSTANT, TENANT_USER_STATUS_CONSTANT } from "@/constants/tenant-constant";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { DialogCreate } from "./dialog-create";
import { DialogDeleteTenantUser } from "./dialog-delete";

export function DetailTenant({ id }: { id: string }) {
  const [selectedData, setSelectedData] = useState<TenantUser | null>(null);
  const { pagination, handleSearch, search, setPagination } = useDataTable();
  const [status, setStatus] = useState<"ACTIVE" | "INACTIVE" | null>(null);
  const [role, setRole] = useState<"OWNER" | "STAFF" | null>(null);

  const { data: responseDetailTenant, isPending: detailTenantPending } = useQuery({
    queryKey: ["detail-tenant", id],
    queryFn: async () => {
      try {
        const { data } = await api.get<ApiResponse<Tenant>>(`/tenants/${id}`);

        return data;
      } catch (error) {
        toast.add({ type: "error", title: "Gagal mengambil data tenant", description: (error as Error).message });
      }
    },
  });
  const {
    data: responseTenantUser,
    isLoading: tenantUserLoading,
    refetch: refetchTenantUsers,
  } = useQuery({
    queryKey: ["detail-tenant", responseDetailTenant, pagination, search, status, role],
    queryFn: async () => {
      try {
        const { data } = await api.get<ApiResponse<TenantUser[]>>(`/tenants/${id}/users`, {
          params: {
            page: pagination.pageIndex + 1,
            limit: pagination.pageSize,
            ...(search && { search }),
            ...(status && { status }),
            ...(role && { role }),
          },
        });

        return data;
      } catch (error) {
        toast.add({ type: "error", title: "Gagal mengambil data tenant", description: (error as Error).message });
      }
    },
  });

  const handleOpenChange = (open: boolean) => {
    if (!open) setSelectedData(null);
  };

  if (detailTenantPending && !responseDetailTenant) return <div>Memuat detail tenant...</div>;

  return (
    <main className="w-full space-y-4">
      <section className="space-y-4">
        <div className="flex gap-2 items-center">
          <Link href={"/dashboard/admin/tenant"}>
            <Button variant={"outline"}>
              <ArrowLeft />
            </Button>
          </Link>
          <h1 className="text-2xl">Detail Tenant {responseDetailTenant?.data?.name}</h1>
        </div>
        <div className="flex gap-4">
          <Card className="p-1 w-fit h-fit">
            <Image
              src={responseDetailTenant?.data?.logoUrl ?? ""}
              alt={responseDetailTenant?.data?.name ?? ""}
              width={72}
              height={72}
              className="mt-1 rounded-md h-24 w-24 object-cover"
            />
          </Card>
          <div className="space-y-2">
            <h2 className="font-semibold text-xl">{responseDetailTenant?.data?.name}</h2>
            <p className="flex gap-2 items-center text-md">
              <PhoneCall size={16} />
              {responseDetailTenant?.data?.phoneNumber}
            </p>
            <Badge
              className={cn({
                "bg-green-600": responseDetailTenant?.data?.status === "ACTIVE",
                "bg-red-600": responseDetailTenant?.data?.status === "INACTIVE",
              })}
            >
              {responseDetailTenant?.data?.status}
            </Badge>
          </div>
        </div>
      </section>
      <section className="p-2 space-y-4">
        <div className="space-y-2">
          <h2 className="text-muted-foreground text-sm">Deskripsi</h2>
          <p>{responseDetailTenant?.data?.description}</p>
        </div>
        <div className="space-y-2">
          <h2 className="text-muted-foreground text-sm">Tenant User</h2>
          <div className="flex gap-2 my-4">
            <Input placeholder="Cari tenant user berdasarkan nama" onChange={(event) => handleSearch(event.target.value)} />
            <FilterSelect placeholder="Status" items={TENANT_USER_STATUS_CONSTANT} defaultValue={null} onValueChange={(value) => setStatus(value)} />
            <FilterSelect placeholder="Role" items={TENANT_USER_ROLE_CONSTANT} defaultValue={null} onValueChange={(value) => setRole(value)} />
            <Dialog>
              <DialogTrigger render={<Button />}>Buat</DialogTrigger>
              <DialogCreate refetch={refetchTenantUsers} tenantId={id} />
            </Dialog>
          </div>
          <DataTable
            columns={createColumnTableContentTenantUser(setSelectedData)}
            data={responseTenantUser?.data}
            loading={tenantUserLoading}
            pagination={pagination}
            setPagination={setPagination}
            total={responseTenantUser?.meta?.total ?? 0}
          />
          <DialogDeleteTenantUser
            tenantId={id}
            id={selectedData?.id ?? ""}
            onOpenChange={handleOpenChange}
            open={selectedData !== null}
            refetch={refetchTenantUsers}
          />
        </div>
      </section>
    </main>
  );
}
