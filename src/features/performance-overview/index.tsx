import { useState, useCallback } from 'react';
import {
  Box, Button, Typography
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import PopupDialog from '@/common/modals/PopupDialog';
import useToaster from '@/hooks/useToaster';
import usePerformanceData from '@/hooks/usePerformanceData';
import useEmployeeFiltersAndSorting from '@/hooks/useEmployeeFiltersAndSorting';
import { TabPanel } from '@/common/TabPanel';
import { performanceOverviewUIStyles } from '@/features/performance-overview/overview.styles';
import { PERFORMANCE_OVERVIEW_UI_STRINGS } from '@/constants/modules/performanceOverview';
import { Employee } from '@/interfaces/employeePerformanceInterface';
import exportEmployeeDataToExcel from '@/utils/xlsFileCreation';
import { Tab } from '@/features/dashboard/Dashboard.types';
import DashboardTabs from '@/features/dashboard/DashboardTabs';

import EmployeeViewTab from '@/features/performance-overview/components/EmployeeViewTab';
import ManagerViewTab from '@/features/performance-overview/components/ManagerViewTab';

function PerformanceOverviewIndex() {
  const { showToast } = useToaster();
  const navigate = useNavigate();
  const { employees, loading, error } = usePerformanceData();

  const {
    searchTerm, setSearchTerm,
    selectedManager, setSelectedManager,
    sortOrder, setSortOrder,
    filteredSearchedAndSortedEmployees,
    uniqueManagers,
    noRecordsMessage
  } = useEmployeeFiltersAndSorting(employees);

  const [openDownloadDialog, setOpenDownloadDialog] = useState(false);

  const tabs: Tab[] = [
    {
      id: 0,
      label: PERFORMANCE_OVERVIEW_UI_STRINGS.TAB_EMPLOYEE_VIEW
    },
    {
      id: 1,
      label: PERFORMANCE_OVERVIEW_UI_STRINGS.TAB_MANAGER_VIEW
    }
  ];

  const [selectedTab, setSelectedTab] = useState<Tab>(tabs[0]);

  const handleTabClick = useCallback((tab: Tab) => {
    setSelectedTab(tab);
  }, []);

  const handleViewAppraisal = useCallback((appraisalId?: string | null) => {
    if (appraisalId) {
      navigate(`${PERFORMANCE_OVERVIEW_UI_STRINGS.EMPLOYEE_GOAL_FORM_PATH_PREFIX}${appraisalId}`);
    } else {
      showToast(PERFORMANCE_OVERVIEW_UI_STRINGS.APPRAISAL_ID_NOT_AVAILABLE, 'info');
    }
  }, [navigate, showToast]);

  const handleFilteredDownloadRequest = useCallback(() => {
    setOpenDownloadDialog(true);
  }, []);

  const handleDirectDownloadAllData = useCallback(() => {
    if (employees.length > 0) {
      exportEmployeeDataToExcel(employees, 'EmployeePerformanceReport_AllData.xlsx');
      showToast('All employee data downloaded successfully!', 'success');
    } else {
      showToast('No data to download.', 'info');
    }
  }, [employees, showToast]);

  const handleCloseDownloadDialog = useCallback(() => {
    setOpenDownloadDialog(false);
  }, []);

  const exportData = useCallback((dataToExport: Employee[], fileName: string) => {
    if (dataToExport.length > 0) {
      exportEmployeeDataToExcel(dataToExport, fileName);
      showToast('Employee data downloaded successfully!', 'success');
    } else {
      showToast('No data to download for this selection.', 'info');
    }
    handleCloseDownloadDialog();
  }, [showToast, handleCloseDownloadDialog]);

  return (
    <Box sx={performanceOverviewUIStyles.pageContainer}>
      <DashboardTabs
        tabs={tabs}
        onTabClick={handleTabClick}
        selectedTabId={selectedTab.id ?? 0}
      />

      <TabPanel value={selectedTab.id ?? 0} index={0}>
        <EmployeeViewTab
          loading={loading}
          error={error}
          employees={filteredSearchedAndSortedEmployees}
          uniqueManagers={uniqueManagers}
          noRecordsMessage={noRecordsMessage}
          searchTerm={searchTerm}
          selectedManager={selectedManager}
          sortOrder={sortOrder}
          onViewAppraisal={handleViewAppraisal}
          onFilteredDownloadRequest={handleFilteredDownloadRequest}
          onDirectDownloadAllData={handleDirectDownloadAllData}
          onSearchChange={setSearchTerm}
          onManagerChange={setSelectedManager}
          onSortChange={setSortOrder}
        />
      </TabPanel>
      <TabPanel value={selectedTab.id ?? 0} index={1}>
        <ManagerViewTab
          employees={employees}
          loading={loading}
          error={error}
          uniqueManagers={uniqueManagers}
          onViewAppraisal={handleViewAppraisal}
        />
      </TabPanel>

      <PopupDialog
        open={openDownloadDialog}
        onClose={handleCloseDownloadDialog}
        header={PERFORMANCE_OVERVIEW_UI_STRINGS.DOWNLOAD_DIALOG_TITLE}
        body={<Typography>{PERFORMANCE_OVERVIEW_UI_STRINGS.DOWNLOAD_DIALOG_MESSAGE}</Typography>}
        footer={(
          <>
            <Button onClick={() => exportData(employees, 'EmployeePerformanceReport_AllData.xlsx')} variant="outlined">
              {PERFORMANCE_OVERVIEW_UI_STRINGS.DOWNLOAD_DIALOG_ALL_DATA_BUTTON}
            </Button>
            <Button onClick={() => exportData(filteredSearchedAndSortedEmployees, 'EmployeePerformanceReport_Filtered.xlsx')} variant="contained" autoFocus>
              {PERFORMANCE_OVERVIEW_UI_STRINGS.DOWNLOAD_DIALOG_FILTERED_DATA_BUTTON}
            </Button>
          </>
        )}
      />
    </Box>
  );
}

export default PerformanceOverviewIndex;
