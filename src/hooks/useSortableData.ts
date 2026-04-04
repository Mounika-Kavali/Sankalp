import { useState } from "react";

interface SortConfig {
    key: string;
    direction: "asc" | "desc";
}

export default function useSortableData(initialSortConfig?: SortConfig) {
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(initialSortConfig || null);

  const handleSort = (key: string) => {
    setSortConfig((prevConfig) => {
      if (prevConfig?.key === key) {
        return { key, direction: prevConfig.direction === "asc" ? "desc" : "asc" };
      }
      return { key, direction: "asc" };
    });
  };

  return { sortConfig, handleSort };
}
