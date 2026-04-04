import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store/rootReducer';

const selectReportsState = (state: RootState) => state.reports;

export const selectReportsLoading = createSelector(
  selectReportsState,
  (s) => s.loading
);

export const selectReportsError = createSelector(
  selectReportsState,
  (s) => s.error
);

export const selectReports = createSelector(
  selectReportsState,
  (s) => s.reports
);

export const selectReportMenuItems = createSelector(
  selectReportsState,
  (s) => s.menuItems
);
