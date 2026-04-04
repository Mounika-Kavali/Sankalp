/* eslint-disable no-unused-vars */
import {
  TableHead, TableRow, TableCell, Typography, Box, Theme, SxProps
} from "@mui/material";
import { tableHeaderCellStyles } from "@/styles/common/customTablesStyles";
import { TableHeader } from "./interface/customTableInterface";

interface CustomTableHeaderProps {
  headers: TableHeader[];
  onSort?: (key: string) => void;
  sortConfig?: { key: string; direction: "asc" | "desc" };
  headerFontSizes: Record<string, string>;
}

export default function CustomTableHeader({
  headers,
  onSort,
  sortConfig,
  headerFontSizes
}: Readonly<CustomTableHeaderProps>) {
  return (
    <TableHead>
      <TableRow>
        <TableCell sx={tableHeaderCellStyles("default")}>
          <Typography sx={{ fontSize: headerFontSizes, fontWeight: "bold" }}>
            Serial.No
          </Typography>
        </TableCell>
        {headers.map(({
          id, sx, label, value
        }) => (
          <TableCell
            key={id}
            sx={
              {
                ...tableHeaderCellStyles(onSort ? "pointer" : "default"),
                ...sx
              } as SxProps<Theme>
            }
            onClick={() => onSort && onSort(value)}
          >
            <Box display="flex" alignItems="center">
              <Typography sx={{ fontSize: headerFontSizes, fontWeight: "bold" }}>
                {label}
              </Typography>
              {sortConfig?.key === value && (
              <Box component="span" ml={0.5}>
                {sortConfig.direction === "asc" ? "🔼" : "🔽"}
              </Box>
              )}
            </Box>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}
