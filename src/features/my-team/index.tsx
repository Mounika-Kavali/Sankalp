/* eslint-disable @typescript-eslint/no-explicit-any */
import React, {
  useCallback, useState, useMemo
} from 'react';
import {
  Box,
  Tooltip,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import CustomTable from '@/common/customTable/CustomTable';
import CustomPagination from '@/common/customTable/CustomPagination';
import Icon from '@/components/icons/Icon';
import { ERROR_MESSAGES } from '@/constants/messages';
import useToaster from '@/hooks/useToaster';
import useAppNavigation from '@/hooks/useAppNavigation';
import paths from '@/paths';
import DynamicSkeleton from '@/common/loaders/SkeletonLoader/DynamicSkeleton';
import { createTableViewSkeleton } from '../../common/loaders/SkeletonLoader/tableView';
import BulkEmpDataExcelUpload from './components/BulkEmpDataExcelUpload';
import EmpDataExcelTemplateDownload from './components/EmpDataExcelTemplateDownload';
import EmployeePageHeader from './components/EmployeePageHeader';
import { EMPLOYEE_MENU_ACTIONS, EMPLOYEE_TABLE_HEADERS, TOAST_MESSAGES } from './myTeam.constants';
import { useEmployeeData } from './myTeam.hooks';
import { MenuAction } from './myTeam.types';
import { pageContainer } from './myTeam.styles';

function EmployeesIndex() {
  const { showToast } = useToaster();
  const { navigateTo } = useAppNavigation();

  const {
    employees, loading, totalCount, currentPage, pageSize, searchInput,
    setSearchInput, handlePageChange, handlePageSizeChange, isHrDepartment,
    fetchEmployeeList
  } = useEmployeeData();

  const [visiblePopupComponent, setVisiblePopupComponent] = useState<'upload' | 'download' | null>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedRowId, setSelectedRowId] = useState<string | null>(null);
  const [selectedRow, setSelectedRow] = useState<any>(null);
  const tableViewSkeleton = useMemo(() => createTableViewSkeleton(), []);

  const handleEdit = useCallback(async (employeeId: string) => {
    navigateTo(paths.employeeDetails, employeeId);
  }, [navigateTo]);

  const handleMenuClose = useCallback(() => {
    setAnchorEl(null);
    setSelectedRowId(null);
    setSelectedRow(null);
  }, []);

  const handleMenuActionClick = useCallback((action: MenuAction) => {
    if (selectedRowId) {
      const url = action.onClick(selectedRowId);
      if (typeof url === 'string') {
        navigateTo(url);
        handleMenuClose();
      }
    }
  }, [navigateTo, selectedRowId, handleMenuClose]);

  const handleActionClick = useCallback((
    event: React.MouseEvent<HTMLElement>,
    rowId: string,
    row: any
  ) => {
    setAnchorEl(event.currentTarget);
    setSelectedRowId(rowId);
    setSelectedRow(row);
  }, []);

  const handleClosePopupDialog = useCallback(() => {
    setVisiblePopupComponent(null);
    fetchEmployeeList();
  }, [fetchEmployeeList]);

  return (
    <Box sx={pageContainer}>
      {loading ? (
        <DynamicSkeleton config={tableViewSkeleton} />
      ) : (
        <>
          <EmployeePageHeader
            searchInput={searchInput}
            setSearchInput={setSearchInput}
            isHrDepartment={isHrDepartment}
            onOpenDownloadPopup={() => setVisiblePopupComponent('download')}
            onOpenUploadPopup={() => setVisiblePopupComponent('upload')}
          />

          <CustomTable
            data={employees}
            headers={EMPLOYEE_TABLE_HEADERS}
            onView={handleEdit}
            onActionClick={handleActionClick}
            idField="employeeId"
            iconName="moreVertIcon"
            currentSerial={(currentPage - 1) * pageSize + 1}
          />

          <CustomPagination
            totalCount={totalCount}
            currentPage={currentPage}
            onPageChange={handlePageChange}
            pageSize={pageSize}
            onPageSizeChange={handlePageSizeChange}
            disabled={totalCount <= 10}
          />

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          >
            {EMPLOYEE_MENU_ACTIONS.map((action) => {
              const isActionDisabled = action.disabled && selectedRow
                ? action.disabled(selectedRow)
                : false;

              return (
                <Tooltip
                  key={action.label}
                  title={isActionDisabled ? 'Inactive employee' : ''}
                  placement="left"
                >
                  <Box>
                    <MenuItem
                      onClick={() => handleMenuActionClick(action)}
                      disabled={isActionDisabled}
                    >
                      {action.icon && (
                      <ListItemIcon>
                        <Icon name={action.icon} fontSize="small" />
                      </ListItemIcon>
                      )}
                      <ListItemText>{action.label}</ListItemText>
                    </MenuItem>
                  </Box>
                </Tooltip>
              );
            })}
          </Menu>
        </>
      )}

      {visiblePopupComponent === 'download' && (
        <EmpDataExcelTemplateDownload
          open
          onClose={handleClosePopupDialog}
          onFail={() => showToast(ERROR_MESSAGES.DOWNLOAD(TOAST_MESSAGES.FAILED_TO_DOWNLOAD_EXCEL), 'error')}
        />
      )}
      {visiblePopupComponent === 'upload' && (
        <BulkEmpDataExcelUpload
          open
          onClose={handleClosePopupDialog}
          onFail={() => showToast(ERROR_MESSAGES.UPLOAD(TOAST_MESSAGES.FAILED_TO_UPLOAD_EXCEL), 'error')}
        />
      )}
    </Box>
  );
}

export default EmployeesIndex;
