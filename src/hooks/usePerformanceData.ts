import { useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../store';
import { useAppSelector } from '../store';
import useToaster from './useToaster';
import { getItemFromStorage } from '../utils/browserStorage';
import { ERROR_MESSAGES } from '../constants/messages';
import { fetchEmployeePerformanceOverviewAction as fetchEmployeePerformanceOverviewThunk } from '@/slices/employeePerformance';
import {
  selectAllEmployeePerformance,
  selectEmployeePerformanceLoading,
  selectEmployeePerformanceError
} from '@/slices/employeePerformance/employeePerformanceSelectors';
import { PERFORMANCE_OVERVIEW_STRINGS } from '../constants/modules/performanceOverview';

interface UsePerformanceDataResult {
  employees: ReturnType<typeof selectAllEmployeePerformance>;
  loading: ReturnType<typeof selectEmployeePerformanceLoading>;
  error: ReturnType<typeof selectEmployeePerformanceError>;
}

const usePerformanceData = (): UsePerformanceDataResult => {
  const dispatch: AppDispatch = useDispatch();
  const { showToast } = useToaster();

  const employees = useAppSelector(selectAllEmployeePerformance);
  const loading = useAppSelector(selectEmployeePerformanceLoading);
  const error = useAppSelector(selectEmployeePerformanceError);

  const fetchPerformanceData = useCallback(async () => {
    const managerId = getItemFromStorage(PERFORMANCE_OVERVIEW_STRINGS.EMPLOYEE_ID);
    if (managerId) {
      await dispatch(fetchEmployeePerformanceOverviewThunk({ employeeId: managerId }));
    } else {
      showToast(
        ERROR_MESSAGES.FETCH(PERFORMANCE_OVERVIEW_STRINGS.MANAGER_ID_LOCAL_STORAGE_KEY),
        'error'
      );
    }
  }, [dispatch, showToast]);

  useEffect(() => {
    fetchPerformanceData();
  }, [fetchPerformanceData]);

  return { employees, loading, error };
};

export default usePerformanceData;
