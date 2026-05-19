import { useEffect } from "react";
import { useAppSelector } from "./useAppDispatch";

export function useUnsavedChanges(): boolean {
  const drafts = useAppSelector((s) => s.table.drafts);
  const editingRowId = useAppSelector((s) => s.table.editingRowId);

  const hasActiveDrafts =
    Object.keys(drafts).length > 0 && editingRowId !== null;

  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (hasActiveDrafts) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [hasActiveDrafts]);

  return hasActiveDrafts;
}
