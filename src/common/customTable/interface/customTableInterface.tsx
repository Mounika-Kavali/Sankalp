/* eslint-disable no-unused-vars */
/* eslint-disable no-undef */
import { SxProps, Theme } from "@mui/material";
import { IconName } from "@/components/icons/iconsList";

export type AllowedValue = string | number | boolean | Date | null;

export interface TableHeader {
  id: number;
  label: string;
  value: string;
  width?: string;
  sx?: SxProps<Theme>;
}

export interface CustomTableProps<T extends object> {
  data: T[];
  headers: TableHeader[];
  idField: keyof T;
  onEdit?: (id: string) => void;
  onDelete?: (event: React.MouseEvent<HTMLElement>, id: string, row: T) => void;
  onView?: (id: string) => void;
  onNavigate?: (id: string) => void;
  onCellClick?: (id: string, field: string, row: T) => void;
  onActionClick?: (event: React.MouseEvent<HTMLElement>, id: string, row: T) => void;
  clickableFields?: string[];
  isEditDisabled?: boolean;
  isDeleteDisabled?: boolean;
  currentSerial?: number;
  iconName?: IconName;
  isNavigateDisabled?: (row: T) => boolean;
  sortConfig?: { key: string; direction: "asc" | "desc" };
  onSort?: (key: string) => void;
}
