import { Employee } from '@/interfaces/employeePerformanceInterface';

export interface EmployeePerformanceState {
  employees: Employee[];
  loading: 'idle' | 'pending' | 'succeeded' | 'failed';
  error: string | null;
}
