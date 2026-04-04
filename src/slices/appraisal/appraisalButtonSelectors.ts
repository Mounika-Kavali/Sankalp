import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store/rootReducer';

const selectAppraisalButtonState = (state: RootState) => state.appraisalButton;

export const selectIsCompetencyUpdatedForResubmit = createSelector(
  selectAppraisalButtonState,
  (s) => s.isCompetencyUpdatedForResubmit
);

export const selectButtonEmpSelectedAppraisalData = createSelector(
  selectAppraisalButtonState,
  (s) => s.empSelectedAppraisalData
);

export const selectButtonReviewPeriods = createSelector(
  selectAppraisalButtonState,
  (s) => s.reviewPeriods
);
