import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store/rootReducer';
import type { IEmployeeDetails } from './employeeTypes';

const selectEmployeeDetailsState = (state: RootState) => state.employeeDetails;

export const selectEmployeeDetailsLoading = createSelector(
  selectEmployeeDetailsState,
  (s) => s.loading
);

export const selectEmployeeDetailsError = createSelector(
  selectEmployeeDetailsState,
  (s) => s.error
);

export const selectCurrentEmployeeData = createSelector(
  selectEmployeeDetailsState,
  (s) => s.data
);

export const selectAllEmployees = createSelector(
  selectEmployeeDetailsState,
  (s) => s.allEmployee
);

export const selectEmpRelatedData = createSelector(
  selectEmployeeDetailsState,
  (s) => s.empRelatedData
);

export const selectDepartmentsList = createSelector(
  selectEmpRelatedData,
  (r) => r.departmentsList
);

export const selectDesignationGradesList = createSelector(
  selectEmpRelatedData,
  (r) => r.designationGradesList
);

export const selectRoleTypesList = createSelector(
  selectEmpRelatedData,
  (r) => r.roleTypesList
);

/** Derived: find a single employee by id without re-filtering on every render */
export const selectEmployeeById = (employeeId: string) => createSelector(
  selectAllEmployees,
  (employees) => employees.find((e: IEmployeeDetails) => e.employeeId === employeeId) ?? null
);
