import { OnChangeFn, PaginationState } from "@tanstack/react-table";

export type DataTableProps<TData extends RowData> = {
  columns: ColumnDef<DataTableFeatures, TData>[];
  data: TData[] | undefined;
  loading: boolean;
  total: number;
  pagination: PaginationState;
  setPagination: OnChangeFn<PaginationState>;
};

export type DataTableAction = { label: string | ReactNode; variant?: "default" | "destructive"; action?: () => void };
