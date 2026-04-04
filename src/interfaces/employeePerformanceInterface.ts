// src/interfaces/employeePerformanceRecordinterface.ts
import React from 'react';

export interface RawEmployeeHierarchyRecord {
  reporting_manager_name: string | null;
  reporting_manager_id: string | null;
  name?: string | null;
  employeeId?: string | null;
  appraisalCycle?: string | null;
  empAppraisalRequestsId?: string | null;
  is_employee_also_a_manager: 'Yes' | 'No';
  employee_direct_reports_count: number | string;
  emp_appraisal_requests_id: string | null;
  cycle_name: string | null;
  appraisal_status_name: string | null;
  appraisal_status_id: number | null;
  emp_id?: string;
  department_name?: string | null;
  designation_name?: string | null;
  grade_type?: string | null;
  emailid?: string;
  date_of_joining?: string;
  contact_no?: string;
  total_count?: number;
  employee_number: string;
  employee_name: string;
}

export interface EmployeePerformanceRecord extends RawEmployeeHierarchyRecord {}

export interface Employee {
  id: string;
  employeeId: string;
  name: string;
  currentStage: number;
  appraisalCycle: string | null;
  appraisalStatusName: string | null;
  appraisalStatusId: number | null;
  empAppraisalRequestsId: string | null;
  reportingManagerName: string | null;
  reportingManagerId: string | null;
  isEmployeeAlsoAManager: 'Yes' | 'No';
  employeeDirectReportsCount: number | string;
  emailId?: string;
  avatar?: string;
  departmentName?: string | null;
  designationName?: string | null;
  gradeType?: string | null;
  dateOfJoining?: string;
  contactNo?: string;
}

export interface ApiResponse {
  status: string;
  data: RawEmployeeHierarchyRecord[] | RawEmployeeHierarchyRecord | null;
  message: string | null;
}

export interface FetchEmployeePerformanceParams {
  employeeId?: string;
  search?: string;
}

export interface PaginationData {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  limit: number;
}

export interface PaginatedApiResponse {
  status: string;
  data: {
    employees: Employee[];
    pagination: {
      total_items: number;
      total_pages: number;
      current_page: number;
      page_size: number;
    };
  } | null;
  message: string | null;
}

export interface ManagerOption {
  id: string;
  name: string;
}

export interface PerformanceHeaderProps {
  searchTerm: string;
  onSearchChange: (_searchTerm: string) => void;
  sortOption: string;
  onSortChange: (_inputsortOption: string) => void;
  selectedManager: string;
  onManagerChange: (_managerId: string) => void;
  onShowChart: () => void;
  showChartToggle: boolean;
  managersList: ManagerOption[];
}
export interface UseEmployeeFiltersAndSortingResult {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  selectedManager: string;
  setSelectedManager: React.Dispatch<React.SetStateAction<string>>;
  sortOrder: string;
  setSortOrder: React.Dispatch<React.SetStateAction<string>>;
  filteredSearchedAndSortedEmployees: Employee[];
  uniqueManagers: ManagerOption[];
  noRecordsMessage: string;
}
export interface FilteredSearchDataProps {
  readonly placeholder?: string;
  readonly width?: number;
  readonly variant?: 'outlined' | 'filled' | 'standard';
  readonly value?: string;
  readonly setSearchInput: (_input: string) => void;
}
