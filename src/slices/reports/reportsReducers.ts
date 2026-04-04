import { ActionReducerMapBuilder } from '@reduxjs/toolkit';
import { ReportsState } from './reportsTypes';
import { fetchReportsInternalThunk } from './reportsActions';

const addReportsReducers = (builder: ActionReducerMapBuilder<ReportsState>) => {
  builder
    .addCase(fetchReportsInternalThunk.pending, (state) => ({
      ...state,
      loading: true,
      error: null
    }))
    .addCase(fetchReportsInternalThunk.fulfilled, (state, action) => ({
      ...state,
      loading: false,
      reports: action.payload,
      error: null
    }))
    .addCase(fetchReportsInternalThunk.rejected, (state, action) => ({
      ...state,
      loading: false,
      reports: null,
      error: action.payload as string
    }));
};

export default addReportsReducers;
