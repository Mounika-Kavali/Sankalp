import React, { useState, memo } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import Popover from "@mui/material/Popover";
import Menu from "@mui/material/Menu";
import Stack from "@mui/material/Stack";

// --- Icons ---
import FilterListIcon from '@mui/icons-material/FilterList';
import ImportExportIcon from '@mui/icons-material/ImportExport';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import FilteredSearchData from "@/components/FilteredSearchData";
import { PerformanceHeaderProps } from "@/interfaces/kanbanInterface";
import { PERFORMANCE_HEADER_UI_LABELS } from "@/constants/modules/performanceOverview";
import { PerformanceHeaderPropTypes } from "@/constants/modules/propTypes";
import { SORT_OPTIONS } from "../overview.constants";

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#F7F8FC',
    borderRadius: '12px',
    mb: 3
  },
  button: {
    color: '#5E6A82',
    textTransform: 'none',
    fontWeight: 500,
    fontSize: '0.875rem',
    backgroundColor: 'transparent',
    '& .MuiSvgIcon-root': {
      color: '#5E6A82',
      fontSize: '1.25rem'
    },
    '&:hover': {
      backgroundColor: 'rgba(94, 106, 130, 0.08)'
    }
  },
  searchField: {
    minWidth: '280px',
    backgroundColor: 'white',
    '& .MuiOutlinedInput-root': {
      borderRadius: '8px',
      '& fieldset': {
        borderColor: '#E0E0E0'
      }
    }
  },
  popoverContent: {
    p: 2,
    minWidth: '250px'
  }
};

const PerformanceHeader: React.FC<PerformanceHeaderProps> = memo(({
  searchTerm,
  onSearchChange,
  sortOption,
  onSortChange,
  selectedManager,
  onManagerChange,
  onShowChart,
  showChartToggle,
  managersList,
  onDownload
}) => {
  const [filterAnchorEl, setFilterAnchorEl] = useState<null | HTMLElement>(null);
  const [sortAnchorEl, setSortAnchorEl] = useState<null | HTMLElement>(null);

  const handleFilterClick = (event: React.MouseEvent<HTMLElement>) => setFilterAnchorEl(
    event.currentTarget
  );
  const handleFilterClose = () => setFilterAnchorEl(null);

  const handleSortClick = (event: React.MouseEvent<HTMLElement>) => setSortAnchorEl(
    event.currentTarget
  );
  const handleSortClose = () => setSortAnchorEl(null);

  const handleSortSelect = (value: string) => {
    onSortChange(value);
    handleSortClose();
  };

  const handleManagerSelect = (managerId: string) => {
    onManagerChange(managerId);
    handleFilterClose();
  };

  const openFilter = Boolean(filterAnchorEl);
  const openSort = Boolean(sortAnchorEl);

  return (
    <>
      <Box sx={styles.container}>
        <Stack direction="row" spacing={1}>
          <Button sx={styles.button} startIcon={<FilterListIcon />} onClick={handleFilterClick}>
            Filter
          </Button>
          <Button sx={styles.button} startIcon={<ImportExportIcon />} onClick={handleSortClick}>
            Sort
          </Button>
        </Stack>

        <Box sx={{ mx: 2 }} />
        <FilteredSearchData
          placeholder={PERFORMANCE_HEADER_UI_LABELS.SEARCH_EMPLOYEES_LABEL}
          variant="outlined"
          value={searchTerm}
          setSearchInput={onSearchChange}
          width={280}
        />
        <Box sx={{ flexGrow: 1 }} />
        <Stack direction="row" spacing={1}>
          <Button sx={styles.button} startIcon={<DownloadOutlinedIcon />} onClick={onDownload}>
            {PERFORMANCE_HEADER_UI_LABELS.DOWNLOAD_BUTTON_LABEL}
          </Button>
          <Button sx={styles.button} startIcon={<BarChartOutlinedIcon />} onClick={onShowChart}>
            {showChartToggle
              ? PERFORMANCE_HEADER_UI_LABELS.HIDE_CHART_BUTTON
              : PERFORMANCE_HEADER_UI_LABELS.SHOW_CHART_BUTTON}
          </Button>
        </Stack>
      </Box>

      {/* Filter Popover */}
      <Popover
        open={openFilter}
        anchorEl={filterAnchorEl}
        onClose={handleFilterClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      >
        <Box sx={styles.popoverContent}>
          <TextField
            select
            label={PERFORMANCE_HEADER_UI_LABELS.FILTER_BY_MANAGER_LABEL}
            value={selectedManager}
            onChange={(e) => handleManagerSelect(e.target.value)}
            size="small"
            fullWidth
          >
            <MenuItem value={PERFORMANCE_HEADER_UI_LABELS.ALL_MANAGERS_VALUE}>
              {PERFORMANCE_HEADER_UI_LABELS.ALL_MANAGERS_LABEL}
            </MenuItem>
            {managersList.map((manager) => (
              <MenuItem key={manager.id} value={manager.id}>{manager.name}</MenuItem>
            ))}
          </TextField>
        </Box>
      </Popover>

      {/* Sort Menu */}
      <Menu anchorEl={sortAnchorEl} open={openSort} onClose={handleSortClose}>
        {SORT_OPTIONS.map((option) => (
          <MenuItem
            key={option.value}
            onClick={() => handleSortSelect(option.value)}
            selected={option.value === sortOption}
          >
            {option.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
});

PerformanceHeader.propTypes = PerformanceHeaderPropTypes;

export default PerformanceHeader;
