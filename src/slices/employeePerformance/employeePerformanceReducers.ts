/* eslint-disable max-len */
import { ActionReducerMapBuilder } from '@reduxjs/toolkit';
import { EmployeePerformanceState } from './employeePerformanceTypes';
import { fetchEmployeePerformanceOverviewAction } from './employeePerformanceActions';

const addEmployeePerformanceReducers = (builder: ActionReducerMapBuilder<EmployeePerformanceState>) => {
  builder
    .addCase(fetchEmployeePerformanceOverviewAction.pending, (state) => ({
      ...state,
      loading: 'pending',
      error: null,
      employees: []
    }))
    .addCase(fetchEmployeePerformanceOverviewAction.fulfilled, (state, action) => ({
      ...state,
      loading: 'succeeded',
      employees: action.payload,
      error: null
    }))
    .addCase(fetchEmployeePerformanceOverviewAction.rejected, (state, action) => ({
      ...state,
      loading: 'failed',
      error: action.payload as string,
      employees: []
    }));
};

export default addEmployeePerformanceReducers;
