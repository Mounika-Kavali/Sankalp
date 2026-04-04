import React from 'react';
import {
  Paper,
  Typography,
  Pagination,
  Select,
  MenuItem,
  FormControl,
  SelectChangeEvent,
  Box
} from '@mui/material';
import {
  paperStyles,
  typographyStyles,
  controlsWrapperStyles,
  paginationStyles,
  selectStyles
} from '@/styles/common/customTablesStyles';

type CustomPaginationProps = {
  totalCount: number;
  currentPage: number;
  onPageChange: (_event: React.ChangeEvent<unknown>, _page: number) => void;
  pageSize: number;
  onPageSizeChange: (_event: SelectChangeEvent<number>) => void;
  disabled?: boolean;
};

function CustomPagination({
  totalCount,
  currentPage,
  onPageChange,
  pageSize,
  onPageSizeChange,
  disabled = false
}: Readonly<CustomPaginationProps>) {
  const firstItem = totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const lastItem = Math.min(currentPage * pageSize, totalCount);

  return (
    <Paper elevation={2} sx={paperStyles(disabled)}>
      <Typography variant="body2" sx={typographyStyles}>
        Showing
        {' '}
        {firstItem}
        {' '}
        to
        {' '}
        {lastItem}
        {' '}
        of
        {' '}
        {totalCount}
        {' '}
        entries
      </Typography>

      <Box sx={controlsWrapperStyles}>
        <Pagination
          count={Math.ceil(totalCount / pageSize)}
          page={currentPage}
          onChange={onPageChange}
          showFirstButton
          showLastButton
          disabled={disabled}
          sx={paginationStyles}
        />

        <FormControl variant="outlined" size="small">
          <Select
            value={pageSize}
            onChange={onPageSizeChange}
            disabled={disabled}
            sx={selectStyles}
          >
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={25}>25</MenuItem>
            <MenuItem value={50}>50</MenuItem>
            <MenuItem value={100}>100</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Paper>
  );
}

export default CustomPagination;
