import {
  TableBody, TableRow, TableCell, Typography, Theme, SxProps
} from "@mui/material";
import { formatCellValue, isClickableCell, getFormatType } from "@/utils/customTableUtils";
import {
  tableCellStyles,
  noDataCellStyles
} from "@/styles/common/customTablesStyles";
import { NO_DATA_MESSAGE } from "@/constants/modules/customTableConstants";
import ActionCell from "./ActionCell";
import { CustomTableProps, TableHeader } from "./interface/customTableInterface";
import StatusPill from "./StatusPill";

type CustomTableBodyProps<T extends object> = Pick<
  CustomTableProps<T>,
  | "data"
  | "headers"
  | "idField"
  | "onCellClick"
  | "clickableFields"
  | "isNavigateDisabled"
  | "currentSerial"
  | "onNavigate"
  | "onActionClick"
  | "onView"
  | "onEdit"
  | "onDelete"
  | "isEditDisabled"
  | "isDeleteDisabled"
  | "iconName"
> & {
  cellFontSizes: Record<string, string>;
  buttonFontSizes: Record<string, string>;
  noDataFontSizes: Record<string, string>;
  totalColumns: number;
};

export default function CustomTableBody<
  T extends object
>({
  data,
  headers,
  idField,
  totalColumns,
  cellFontSizes,
  buttonFontSizes,
  noDataFontSizes,
  currentSerial = 1,
  ...actionProps
}: Readonly<CustomTableBodyProps<T>>) {
  const renderCellContent = (item: T, head: TableHeader) => {
    if (head.label === "Action") {
      return (
        <ActionCell
          item={item}
          idField={idField}
          buttonFontSizes={buttonFontSizes}
          {...actionProps}
        />
      );
    }

    if (head.label.toLowerCase() === 'status') {
      const statusValue = item[head.value as keyof T];
      return typeof statusValue === 'string' ? <StatusPill status={statusValue} /> : '—';
    }

    const formatType = getFormatType(head.label);
    const cellValue = formatCellValue(
        item[head.value as keyof T] as string | number | boolean | Date | null,
        formatType
    );

    return <Typography sx={{ fontSize: cellFontSizes }}>{cellValue}</Typography>;
  };

  if (data.length === 0) {
    return (
      <TableBody>
        <TableRow>
          <TableCell colSpan={totalColumns} sx={noDataCellStyles}>
            <Typography sx={{ fontSize: noDataFontSizes }}>{NO_DATA_MESSAGE}</Typography>
          </TableCell>
        </TableRow>
      </TableBody>
    );
  }

  return (
    <TableBody>
      {data.map((item, index) => (
        <TableRow key={item[idField] as string} hover>
          <TableCell sx={tableCellStyles()}>
            <Typography sx={{ fontSize: cellFontSizes }}>
              {currentSerial + index}
            </Typography>
          </TableCell>
          {headers.map((head) => {
            const isCellClickable = isClickableCell(
              head.value,
              item,
              actionProps.clickableFields ?? [],
              actionProps.isNavigateDisabled
            );
            return (
              <TableCell
                key={head.id}
                onClick={() => isCellClickable
                  && actionProps.onCellClick?.(item[idField] as string, head.value, item)}
                sx={
                  {
                    ...tableCellStyles(head.width, isCellClickable),
                    ...head.sx
                  } as SxProps<Theme>
                }
              >
                {renderCellContent(item, head)}
              </TableCell>
            );
          })}
        </TableRow>
      ))}
    </TableBody>
  );
}
