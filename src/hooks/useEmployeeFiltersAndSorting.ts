import { useState, useMemo } from 'react';
import {
  filter, sortBy, uniqBy, orderBy
} from 'lodash';
import { Employee, UseEmployeeFiltersAndSortingResult }
  from '../interfaces/employeePerformanceInterface';
import {
  PERFORMANCE_OVERVIEW_STRINGS,
  APPRAISAL_CYCLE_REGEX
} from '../constants/modules/performanceOverview';

function isEmployeeWithManagerInfo(
  e: Employee
): e is Employee & {
  reportingManagerId: string;
  reportingManagerName: string;
} {
  return typeof e.reportingManagerId === 'string'
    && typeof e.reportingManagerName === 'string';
}

const parseAppraisalCycle = (
  cycle: string | null | undefined
): { year: number; quarter: number } | null => {
  if (
    !cycle
    || cycle.trim() === ''
    || cycle.toLowerCase()
    === PERFORMANCE_OVERVIEW_STRINGS.APPRAISAL_CYCLE_NA
  ) {
    return null;
  }

  const quarterMatch = APPRAISAL_CYCLE_REGEX.QUARTER_PATTERN.exec(cycle);
  if (quarterMatch) {
    return {
      year: parseInt(quarterMatch[1], 10),
      quarter: parseInt(quarterMatch[2], 10)
    };
  }

  const yearMatch = APPRAISAL_CYCLE_REGEX.YEAR_PATTERN.exec(cycle);
  if (yearMatch) {
    return {
      year: parseInt(yearMatch[1], 10),
      quarter: 0
    };
  }

  return null;
};

const getAppraisalCycleSortKey = (employee: Employee, asc: boolean): number => {
  const parsed = parseAppraisalCycle(employee.appraisalCycle);
  if (!parsed) {
    return asc ? Infinity : -Infinity;
  }
  return parsed.year * 100 + parsed.quarter;
};

const useEmployeeFiltersAndSorting = (
  employees: Employee[]
): UseEmployeeFiltersAndSortingResult => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedManager, setSelectedManager] = useState<string>(
    PERFORMANCE_OVERVIEW_STRINGS.MANAGER_FILTER_ALL
  );
  const [sortOrder, setSortOrder] = useState<string>(
    PERFORMANCE_OVERVIEW_STRINGS.SORT_NAME_ASC
  );

  const uniqueManagers = useMemo(
    () => sortBy(
      uniqBy(
        filter(employees, isEmployeeWithManagerInfo)
          .map((e) => ({
            id: e.reportingManagerId,
            name: e.reportingManagerName
          })),
        'id'
      ),
      'name'
    ),
    [employees]
  );

  const filteredSearchedAndSortedEmployees = useMemo((): Employee[] => {
    const lowerCaseSearch = searchTerm.toLowerCase();

    const filteredEmployees = filter(employees, (emp: Employee) => {
      const managerMatches = selectedManager
        === PERFORMANCE_OVERVIEW_STRINGS.MANAGER_FILTER_ALL
        || emp.reportingManagerId === selectedManager;
      const searchMatches = !lowerCaseSearch
      || (emp.name && emp?.name?.toLowerCase()?.includes(lowerCaseSearch));
      return managerMatches && searchMatches;
    }) as Employee[];

    const sortConfigMap: Record<string, [string, 'asc' | 'desc']> = {
      [PERFORMANCE_OVERVIEW_STRINGS.SORT_NAME_ASC]: ['name', 'asc'],
      [PERFORMANCE_OVERVIEW_STRINGS.SORT_NAME_DESC]: ['name', 'desc'],
      [PERFORMANCE_OVERVIEW_STRINGS.SORT_EMPLOYEE_ID_ASC]: ['employeeId', 'asc'],
      [PERFORMANCE_OVERVIEW_STRINGS.SORT_EMPLOYEE_ID_DESC]: ['employeeId', 'desc']
    };

    const sortConfig = sortConfigMap[sortOrder];

    if (sortConfig) {
      return orderBy<Employee>(filteredEmployees, [sortConfig[0]], [sortConfig[1]]) as Employee[];
    }

    if (
      sortOrder === PERFORMANCE_OVERVIEW_STRINGS.SORT_CYCLE_ASC
      || sortOrder === PERFORMANCE_OVERVIEW_STRINGS.SORT_CYCLE_DESC
    ) {
      const asc = sortOrder === PERFORMANCE_OVERVIEW_STRINGS.SORT_CYCLE_ASC;
      return orderBy<Employee>(
        filteredEmployees,
        (emp: Employee) => getAppraisalCycleSortKey(emp, asc),
        asc ? 'asc' : 'desc'
      ) as Employee[];
    }

    return filteredEmployees;
  }, [employees, selectedManager, searchTerm, sortOrder]);

  const noRecordsMessage = useMemo(() => {
    const isFiltered = searchTerm !== ''
      || selectedManager !== PERFORMANCE_OVERVIEW_STRINGS.MANAGER_FILTER_ALL
      || sortOrder !== PERFORMANCE_OVERVIEW_STRINGS.SORT_NAME_ASC;

    return isFiltered
      ? PERFORMANCE_OVERVIEW_STRINGS.NO_RECORDS_FILTERED
      : PERFORMANCE_OVERVIEW_STRINGS.NO_RECORDS_DEFAULT;
  }, [searchTerm, selectedManager, sortOrder]);

  return {
    searchTerm,
    setSearchTerm,
    selectedManager,
    setSelectedManager,
    sortOrder,
    setSortOrder,
    filteredSearchedAndSortedEmployees,
    uniqueManagers,
    noRecordsMessage
  };
};

export default useEmployeeFiltersAndSorting;
