import { createSlice } from '@reduxjs/toolkit';
import { EmployeeDetailsState, getDefaultState } from './employeeTypes';
import addEmployeeReducers from './employeeReducers';

const initialState: EmployeeDetailsState = {
  loading: 'idle',
  data: getDefaultState(),
  allEmployee: [],
  empRelatedData: {
    departmentsList: [],
    designationGradesList: [],
    empTypesList: [],
    locationsList: [],
    roleTypesList: []
  },
  error: null
};

const employeeDetailsSlice = createSlice({
  name: 'employeeDetails',
  initialState,
  reducers: {},
  extraReducers: addEmployeeReducers
});

export default employeeDetailsSlice.reducer;
