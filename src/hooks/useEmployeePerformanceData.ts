import { useState, useEffect, useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch, useAppSelector } from '../store';
import {
  fetchEmployeePerformanceOverviewAction as fetchEmployeePerformanceOverviewThunk
} from '@/slices/employeePerformance';
import {
  selectAllEmployeePerformance,
  selectEmployeePerformanceLoading,
  selectEmployeePerformanceError
} from '@/slices/employeePerformance/employeePerformanceSelectors';
import { Employee, FetchEmployeePerformanceParams } from '@/interfaces/employeePerformanceInterface';
import { STAGES } from '@/features/performance-overview/overview.constants';
import { StageDistribution } from '../utils/StageDistribution';
import { useDebounce } from './useDebounce';
import { getItemFromStorage } from '../utils/browserStorage';
import { EMPLOYEEID } from '../constants/key-names';

const INITIAL_SORT_OPTION = 'name-asc';
const SEARCH_DEBOUNCE_DELAY = 500;

interface ChartData {
  name: string;
  value: number;
  color: string;
}

export interface UseEmployeePerformanceData {
  searchTerm: string;
  setSearchTerm: (_term: string) => void;
  sortOption: string;
  setSortOption: (_option: string) => void;
  employees: Employee[];
  loading: 'idle' | 'pending' | 'succeeded' | 'failed';
  error: string | null;
  stageDistribution: StageDistribution[];
  employeeStageChartData: ChartData[];
}

export const useEmployeePerformanceData = (): UseEmployeePerformanceData => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState(INITIAL_SORT_OPTION);

  const debouncedSearchTerm = useDebounce(searchTerm, SEARCH_DEBOUNCE_DELAY);

  const dispatch = useDispatch<AppDispatch>();

  const reduxEmployees = useAppSelector(selectAllEmployeePerformance);
  const loading = useAppSelector(selectEmployeePerformanceLoading);
  const error = useAppSelector(selectEmployeePerformanceError);

  useEffect(() => {
    const employeeId = getItemFromStorage(EMPLOYEEID) || '';
    const fetchParams: FetchEmployeePerformanceParams = {
      employeeId,
      search: debouncedSearchTerm
    };
    dispatch(fetchEmployeePerformanceOverviewThunk(fetchParams));
  }, [dispatch, debouncedSearchTerm]);

  const filteredAndSortedEmployees = useMemo(() => {
    const employeesToProcess = reduxEmployees ?? [];
    const [sortKey, sortDirection] = sortOption.split('-');

    const sortedResult = [...employeesToProcess].sort((a, b) => {
      const aValue = (a[sortKey as keyof Employee]?.toString() ?? '').toLowerCase();
      const bValue = (b[sortKey as keyof Employee]?.toString() ?? '').toLowerCase();

      if (sortDirection === 'asc') {
        return aValue.localeCompare(bValue);
      }
      return bValue.localeCompare(aValue);
    });

    return sortedResult;
  }, [reduxEmployees, sortOption]);

  const stageDistribution: StageDistribution[] = useMemo(
    () => STAGES.map((stage) => ({
      stage,
      count: filteredAndSortedEmployees.filter((emp) => emp.currentStage === stage.id).length
    })),
    [filteredAndSortedEmployees]
  );

  const employeeStageChartData: ChartData[] = useMemo(() => stageDistribution.map((item) => ({
    name: item.stage.name,
    value: item.count,
    color: item.stage.color
  })), [stageDistribution]);

  return {
    searchTerm,
    setSearchTerm,
    sortOption,
    setSortOption,
    employees: filteredAndSortedEmployees,
    loading,
    error,
    stageDistribution,
    employeeStageChartData
  };
};
