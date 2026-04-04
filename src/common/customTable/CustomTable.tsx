import { Table, TableContainer, Paper } from "@mui/material";
import { CustomTableProps } from "./interface/customTableInterface";
import useResponsiveFontSizes from "@/hooks/useResponsiveFontSizes";
import { tableContainerStyles } from "@/styles/common/customTablesStyles";
import CustomTableHeader from "./CustomTableHeader";
import CustomTableBody from "./CustomTableBody";

function CustomTable<T extends object>({
  headers,
  data,
  sortConfig,
  onSort,
  ...rest
}: Readonly<CustomTableProps<T>>) {
  const totalColumns = headers.length + 1;
  const headerFontSizes = useResponsiveFontSizes("0.6em");
  const cellFontSizes = useResponsiveFontSizes("0.5rem");
  const buttonFontSizes = useResponsiveFontSizes("0.6rem");
  const noDataFontSizes = useResponsiveFontSizes("0.6rem");

  return (
    <TableContainer component={Paper} sx={tableContainerStyles}>
      <Table stickyHeader aria-label="custom table">
        <CustomTableHeader
          headers={headers}
          onSort={onSort}
          sortConfig={sortConfig}
          headerFontSizes={headerFontSizes}
        />
        <CustomTableBody
          data={data}
          headers={headers}
          totalColumns={totalColumns}
          cellFontSizes={cellFontSizes}
          buttonFontSizes={buttonFontSizes}
          noDataFontSizes={noDataFontSizes}
          {...rest}
        />
      </Table>
    </TableContainer>
  );
}

export default CustomTable;
