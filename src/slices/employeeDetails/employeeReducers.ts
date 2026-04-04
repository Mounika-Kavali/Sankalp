import { ActionReducerMapBuilder, PayloadAction, Action } from '@reduxjs/toolkit';
import { EmployeeDetailsState } from './employeeTypes';
import {
  fetchAllEmpDetailsAction,
  fetchEmpDetailsByIdAction,
  fetchEmpsRelatedDataAction,
  editEmpDetailsThunk
} from './employeeActions';

const addEmployeeReducers = (builder: ActionReducerMapBuilder<EmployeeDetailsState>) => {
  builder
    .addCase(fetchAllEmpDetailsAction.fulfilled, (state, action) => ({
      ...state,
      allEmployee: action.payload
    }))
    .addCase(fetchEmpDetailsByIdAction.fulfilled, (state, action) => ({
      ...state,
      data: action.payload
    }))
    .addCase(fetchEmpsRelatedDataAction.fulfilled, (state, action) => ({
      ...state,
      empRelatedData: action.payload
    }))
    .addCase(editEmpDetailsThunk.fulfilled, (state) => ({ ...state }))
    .addMatcher(
      (action: Action) => action.type.startsWith('employeeDetails/') && action.type.endsWith('/pending'),
      (state) => ({ ...state, loading: 'pending' as const, error: null })
    )
    .addMatcher(
      (action: Action) => action.type.startsWith('employeeDetails/') && action.type.endsWith('/fulfilled'),
      (state) => ({ ...state, loading: 'succeeded' as const, error: null })
    )
    .addMatcher(
      (action): action is PayloadAction<string> => action.type.startsWith('employeeDetails/') && action.type.endsWith('/rejected'),
      (state, action) => ({ ...state, loading: 'failed' as const, error: action.payload })
    );
};

export default addEmployeeReducers;
