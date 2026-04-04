import {
  useState, useMemo, useCallback, Dispatch, SetStateAction
} from 'react';
import { InfoDisplay } from '@/components/InfoDisplay';
import PerformanceHeader from '@/features/performance-overview/components/PerformanceHeader';
import EmployeeStageDistributionChart from '@/features/performance-overview/components/EmployeeStageDistributionChart';
import useStageDistributionChartData from '@/hooks/useStageDistributionChartData';
import { PERFORMANCE_OVERVIEW_UI_STRINGS, STATUS_UI_TYPES } from '@/constants/modules/performanceOverview';
import { Employee, ManagerOption } from '@/interfaces/employeePerformanceInterface';
import EmployeeKanbanBoard from '@/features/performance-overview/components/EmployeeKanbanBoard';
import DynamicSkeleton from '@/common/loaders/SkeletonLoader/DynamicSkeleton';
import { createKanbanSkeleton } from '@/common/loaders/SkeletonLoader/kanban';

interface EmployeeViewTabProps {
  loading: string;
  error: string | null;
  employees: Employee[];
  uniqueManagers: ManagerOption[];
  noRecordsMessage: string;
  searchTerm: string;
  onSearchChange: Dispatch<SetStateAction<string>>;
  selectedManager: string;
  onManagerChange: Dispatch<SetStateAction<string>>;
  sortOrder: string;
  onSortChange: Dispatch<SetStateAction<string>>;
  onViewAppraisal: (_appraisalId?: string | null) => void;
  onFilteredDownloadRequest: () => void;
  onDirectDownloadAllData: () => void;
}

function EmployeeViewTab({
  loading,
  error,
  employees,
  uniqueManagers,
  noRecordsMessage,
  searchTerm,
  onSearchChange,
  selectedManager,
  onManagerChange,
  sortOrder,
  onSortChange,
  onViewAppraisal,
  onFilteredDownloadRequest,
  onDirectDownloadAllData
}: Readonly<EmployeeViewTabProps>) {
  const getChartData = useStageDistributionChartData(employees);
  const [showChart, setShowChart] = useState(false);
  const kanbanSkeleton = useMemo(() => createKanbanSkeleton(), []);

  const handleDownload = useCallback(() => {
    const isFiltered = selectedManager !== '' || searchTerm !== '';
    if (isFiltered) {
      onFilteredDownloadRequest();
    } else {
      onDirectDownloadAllData();
    }
  }, [selectedManager, searchTerm, onFilteredDownloadRequest, onDirectDownloadAllData]);

  const content = useMemo(() => {
    if (loading === STATUS_UI_TYPES.PENDING) {
      return <DynamicSkeleton config={kanbanSkeleton} />;
    }
    if (loading === STATUS_UI_TYPES.FAILED && error) {
      return <InfoDisplay message={`${PERFORMANCE_OVERVIEW_UI_STRINGS.ERROR_PREFIX} ${error}`} type="error" />;
    }
    if (employees.length === 0) {
      return <InfoDisplay message={noRecordsMessage} />;
    }
    return <EmployeeKanbanBoard employees={employees} onViewAppraisal={onViewAppraisal} />;
  }, [loading, error, employees, noRecordsMessage, onViewAppraisal, kanbanSkeleton]);

  return (
    <>
      <PerformanceHeader
        searchTerm={searchTerm}
        onSearchChange={onSearchChange}
        selectedManager={selectedManager}
        onManagerChange={onManagerChange}
        sortOption={sortOrder}
        onSortChange={onSortChange}
        onShowChart={() => setShowChart((p) => !p)}
        showChartToggle={showChart}
        managersList={uniqueManagers}
        onDownload={handleDownload}
      />
      {showChart && <EmployeeStageDistributionChart data={getChartData} />}
      {content}
    </>
  );
}

export default EmployeeViewTab;
