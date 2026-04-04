import {
  memo, Suspense, lazy, useMemo
} from 'react';
import { Box, Button } from '@mui/material';
import { InfoDisplay } from '@/components/InfoDisplay';
import useManagerCollapse from '@/hooks/useManagerCollapse';
import {
  PERFORMANCE_OVERVIEW_UI_STRINGS,
  STATUS_UI_TYPES
} from '@/constants/modules/performanceOverview';
import {
  Employee,
  ManagerOption
} from '@/interfaces/employeePerformanceInterface';
import DynamicSkeleton from '@/common/loaders/SkeletonLoader/DynamicSkeleton';
import { createManagerViewSkeleton } from '@/common/loaders/SkeletonLoader/managerView';

const ManagerPerformanceView = lazy(
  () => import('@/features/performance-overview/components/ManagerPerformanceView')
);

interface ManagerViewTabProps {
  employees: Employee[];
  loading: string;
  error: string | null;
  uniqueManagers: ManagerOption[];
  onViewAppraisal: (_appraisalId?: string | null) => void;
}

function ManagerViewTab({
  employees,
  loading,
  error,
  uniqueManagers,
  onViewAppraisal
}: Readonly<ManagerViewTabProps>) {
  const {
    collapsedManagers,
    setCollapsedManagers,
    toggleButtonText,
    handleToggleButtonClick
  } = useManagerCollapse(uniqueManagers);

  const managerViewSkeleton = useMemo(
    () => createManagerViewSkeleton({ managerCount: 2 }),
    []
  );

  const content = useMemo(() => {
    if (loading === STATUS_UI_TYPES.PENDING) {
      return <DynamicSkeleton config={managerViewSkeleton} />;
    }
    if (loading === STATUS_UI_TYPES.FAILED && error) {
      return (
        <InfoDisplay
          message={`${PERFORMANCE_OVERVIEW_UI_STRINGS.ERROR_PREFIX} ${error}`}
          type="error"
        />
      );
    }
    if (employees.length === 0) {
      return (
        <InfoDisplay
          message={PERFORMANCE_OVERVIEW_UI_STRINGS.NO_EMPLOYEES_FOUND}
        />
      );
    }
    return (
      <Suspense fallback={<DynamicSkeleton config={managerViewSkeleton} />}>
        <ManagerPerformanceView
          employees={employees}
          onViewAppraisal={onViewAppraisal}
          managersList={uniqueManagers}
          collapsedManagers={collapsedManagers}
          setCollapsedManagers={setCollapsedManagers}
        />
      </Suspense>
    );
  }, [
    loading,
    error,
    employees,
    onViewAppraisal,
    uniqueManagers,
    collapsedManagers,
    setCollapsedManagers,
    managerViewSkeleton
  ]);

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
        <Button
          variant="outlined"
          size="small"
          onClick={handleToggleButtonClick}
          disabled={loading === STATUS_UI_TYPES.PENDING || employees.length === 0}
        >
          {toggleButtonText}
        </Button>
      </Box>
      {content}
    </>
  );
}

export default memo(ManagerViewTab);
