import { Dispatch, SetStateAction } from "react";
import { Stage } from '@/features/performance-overview/overview.constants';
import { Employee } from "./employeePerformanceInterface";

export interface EmployeeKanbanBoardProps {
  onShowChart?: () => void;
  showChartToggle?: boolean;
  employees: Employee[];
  onViewAppraisal: (_appraisalId: string) => void;
}

export interface EmployeeColumnProps {
  stage: Stage;
  employees: Employee[];
  onViewAppraisal: (_appraisalId: string) => void;
}

export interface EmployeeCardProps {
  employee: Employee;
  stageColor: string;
  onViewAppraisal: (_appraisalId: string) => void;
}
export interface ManagerOption {
  id: string;
  name: string;
}
export interface PerformanceHeaderProps {
  searchTerm: string;
  onSearchChange: Dispatch<SetStateAction<string>>;
  sortOption: string;
  onSortChange: Dispatch<SetStateAction<string>>;
  selectedManager: string;
  onManagerChange: Dispatch<SetStateAction<string>>;
  onShowChart: () => void;
  showChartToggle: boolean;
  managersList: ManagerOption[];
  onDownload: () => void;
}
