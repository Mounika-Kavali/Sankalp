import { createSlice } from '@reduxjs/toolkit';
import { EmployeePerformanceState } from './employeePerformanceTypes';
import addEmployeePerformanceReducers from './employeePerformanceReducers';

const initialState: EmployeePerformanceState = {
  employees: [],
  loading: 'idle',
  error: null
};

const employeePerformanceSlice = createSlice({
  name: 'employeePerformance',
  initialState,
  reducers: {},
  extraReducers: addEmployeePerformanceReducers
});

export default employeePerformanceSlice.reducer;
