import React from 'react';
import { Stage, STAGES } from './overview.constants';
import { Employee, ManagerOption } from '../../interfaces/employeePerformanceInterface';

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

export interface ManagerPerformanceViewProps {
  employees: Employee[];
  onViewAppraisal: (_appraisalId: string | null | undefined) => void;
  managersList: ManagerOption[];
  collapsedManagers: Set<string>;
  setCollapsedManagers: React.Dispatch<React.SetStateAction<Set<string>>>;
}

export interface ManagerStageColumnProps {
  stage: typeof STAGES[number];
  employees: Employee[];
  onViewAppraisal: (_appraisalId: string | null | undefined) => void;
}
