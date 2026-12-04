import { toast } from "@/components/ui/toast";
import { api } from "@/configs/axios/client";
import { useQuery } from "@tanstack/react-query";
import { PaginationState } from "@tanstack/react-table";
import { useState } from "react";
import useDebounce from "./use-debounce";
import { DEFAULT_PAGE_INDEX, DEFAULT_PAGE_SIZE } from "@/constants/pagination-constant";

export function useDataTable() {
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: DEFAULT_PAGE_INDEX, pageSize: DEFAULT_PAGE_SIZE });
  const [search, setSearch] = useState<string | null>(null);
  const debounce = useDebounce();

  const handleSearch = (keyword: string) => {
    debounce(() => {
      setSearch(keyword);
      setPagination((prev) => ({ ...prev, pageIndex: DEFAULT_PAGE_INDEX }));
    }, 500);
  };

  return {
    search,
    handleSearch,
    pagination,
    setPagination,
  };
}
