import { ActionReducerMapBuilder } from '@reduxjs/toolkit';
import { ReportsState } from './reportsTypes';
import { fetchReportsInternalThunk, fetchReportMenuItemsThunk } from './reportsActions';

const addReportsReducers = (builder: ActionReducerMapBuilder<ReportsState>) => {
  builder
    .addCase(fetchReportsInternalThunk.pending, (state) => ({
      ...state,
      loading: 'pending' as const,
      error: null
    }))
    .addCase(fetchReportsInternalThunk.fulfilled, (state, action) => ({
      ...state,
      loading: 'succeeded' as const,
      reports: action.payload,
      error: null
    }))
    .addCase(fetchReportsInternalThunk.rejected, (state, action) => ({
      ...state,
      loading: 'failed' as const,
      reports: null,
      error: action.payload as string
    }))
    .addCase(fetchReportMenuItemsThunk.fulfilled, (state, action) => ({
      ...state,
      menuItems: action.payload
    }));
};

export default addReportsReducers;
