import { DataTableFeatures, features } from "@/configs/data-feature";
import { ColumnDef, RowData, useTable } from "@tanstack/react-table";
import { Table, TableBody, TableHead, TableHeader, TableRow, TableCell } from "../ui/table";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { DataTableProps } from "@/types/data-table";
import { FilterSelect } from "./filter-select";
import { LIMIT_OPTION_CONSTANT } from "@/constants/pagination-constant";

export function DataTable<TData extends RowData>({ columns, data, loading, total, pagination, setPagination }: DataTableProps<TData>) {
  const table = useTable({
    features,
    data: data ?? [],
    columns,
    manualPagination: true,
    rowCount: total,
    state: {
      pagination,
    },
    onPaginationChange: setPagination,
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 10,
      },
    },
  });

  return (
    <div className="w-full flex flex-col gap-4">
      <Card className="p-0">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    <table.FlexRender header={header} />
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                    <Loader2 />
                    Memuat data
                  </div>
                </TableCell>
              </TableRow>
            )}
            {table.getRowModel().rows.length === 0 && !loading && (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  Tidak ada data
                </TableCell>
              </TableRow>
            )}
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    <table.FlexRender cell={cell}></table.FlexRender>
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
      <div className="flex justify-between items-center">
        <FilterSelect items={LIMIT_OPTION_CONSTANT} defaultValue={"10"} onValueChange={(value) => setPagination((prev) => ({ ...prev, pageSize: value }))} />
        <div className="flex items-center justify-end space-x-2 py-4">
          <Button variant="outline" size="sm" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
            <ArrowLeft />
          </Button>
          <Button variant="outline" size="sm" disabled>
            {pagination.pageIndex + 1}
          </Button>
          <Button variant="outline" size="sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
            <ArrowRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
