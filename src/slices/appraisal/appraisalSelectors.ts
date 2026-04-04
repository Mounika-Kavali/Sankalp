import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store/rootReducer';

const selectAppraisalState = (state: RootState) => state.appraisal;

export const selectAppraisalLoading = createSelector(
  selectAppraisalState,
  (s) => s.loading
);

export const selectAppraisalError = createSelector(
  selectAppraisalState,
  (s) => s.error
);

export const selectAllAppraisalRequests = createSelector(
  selectAppraisalState,
  (s) => s.empAllAppraisalRequests
);

export const selectSelectedAppraisalData = createSelector(
  selectAppraisalState,
  (s) => s.empSelectedAppraisalData
);

export const selectReviewPeriods = createSelector(
  selectAppraisalState,
  (s) => s.reviewPeriods
);

export const selectOverallRatingsData = createSelector(
  selectAppraisalState,
  (s) => s.overallRatingsData
);

export const selectAppraisalComments = createSelector(
  selectAppraisalState,
  (s) => s.appraisalComments
);

export const selectQuartersApprovedByManager = createSelector(
  selectAppraisalState,
  (s) => s.quartersApprovedByManager
);

export const selectSharedPerformanceData = createSelector(
  selectAppraisalState,
  (s) => s.sharedPerformanceData
);

export const selectAllReviewersList = createSelector(
  selectSharedPerformanceData,
  (s) => s.allReviewersList
);

export const selectReviewInvitesList = createSelector(
  selectSharedPerformanceData,
  (s) => s.reviewInvitesList
);

export const selectEmpPerformanceReviewersList = createSelector(
  selectSharedPerformanceData,
  (s) => s.empPerformanceReviewersList
);

/** Derived: active (non-completed) appraisals */
export const selectActiveAppraisals = createSelector(
  selectAllAppraisalRequests,
  (requests) => requests.filter((r) => r.status !== 'Completed')
);
