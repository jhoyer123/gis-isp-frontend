import { useCallback, useState } from "react";

export type CrudDialogMode = "create" | "update" | "view" | "delete";

export function useCrudDialog<T>() {
  const [mode, setMode] = useState<CrudDialogMode | null>(null);
  const [item, setItem] = useState<T | null>(null);

  const open = useCallback((nextMode: CrudDialogMode, nextItem?: T) => {
    setMode(nextMode);
    setItem(nextItem ?? null);
  }, []);

  const close = useCallback(() => {
    setMode(null);
    setItem(null);
  }, []);

  return {
    mode,
    item,
    isOpen: mode !== null,
    openCreate: () => open("create"),
    openUpdate: (value: T) => open("update", value),
    openView: (value: T) => open("view", value),
    openDelete: (value: T) => open("delete", value),
    close,
  };
}
