import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store/rootReducer';
import type { Employee } from '@/interfaces/employeePerformanceInterface';

const selectEmployeePerformanceState = (state: RootState) => state.employeePerformance;

export const selectEmployeePerformanceLoading = createSelector(
  selectEmployeePerformanceState,
  (s) => s.loading
);

export const selectEmployeePerformanceError = createSelector(
  selectEmployeePerformanceState,
  (s) => s.error
);

export const selectAllEmployeePerformance = createSelector(
  selectEmployeePerformanceState,
  (s) => s.employees
);

export const selectIsPerformanceLoading = createSelector(
  selectEmployeePerformanceLoading,
  (loading) => loading === 'pending'
);

/** Derived: employees who are also managers */
export const selectManagerEmployees = createSelector(
  selectAllEmployeePerformance,
  (employees) => employees.filter((e: Employee) => e.isEmployeeAlsoAManager === 'Yes')
);

/** Derived: find performance record by employeeId */
export const selectEmployeePerformanceById = (employeeId: string) => createSelector(
  selectAllEmployeePerformance,
  (employees) => employees.find((e: Employee) => e.employeeId === employeeId) ?? null
);
