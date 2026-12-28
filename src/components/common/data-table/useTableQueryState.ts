import { useState } from "react";
import type { PaginationState, SortingState } from "@tanstack/react-table";
import type { TableQueryParams } from "./types";

// Estado de la tabla en modo servidor: página, orden y búsqueda.
export function useTableQueryState(initialPageSize = 10) {
  // Página actual (base 0) y tamaño de página
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: initialPageSize,
  });

  // Orden activo
  const [sorting, setSorting] = useState<SortingState>([]);

  // Texto de búsqueda
  const [search, setSearchValue] = useState("");

  // Reinicio de página
  const goToFirstPage = () => setPagination((p) => ({ ...p, pageIndex: 0 }));

  // Cambia el orden y vuelve a la primera página
  const onSortingChange: typeof setSorting = (updater) => {
    setSorting(updater);
    goToFirstPage();
  };

  // Actualiza la búsqueda y vuelve a la primera página
  const setSearch = (value: string) => {
    setSearchValue(value);
    goToFirstPage();
  };

  // Solo se ordena por la primera columna del estado de orden
  const sort = sorting[0];

  const params: TableQueryParams = {
    page: pagination.pageIndex,
    size: pagination.pageSize,
    // Formato esperado: "columna,asc" | "columna,desc"
    sort: sort ? `${sort.id},${sort.desc ? "desc" : "asc"}` : undefined,
    search: search || undefined,
  };

  return {
    params,
    pagination,
    sorting,
    // Acciones
    setSearch,
    onPaginationChange: setPagination,
    onSortingChange,
    resetPage: goToFirstPage,
  };
}

export type TableQueryState = ReturnType<typeof useTableQueryState>;
