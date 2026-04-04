import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store/rootReducer';
import type { IObjectiveData } from '@/interfaces/objectInterface';

const selectObjectiveState = (state: RootState) => state.objective;

export const selectObjectiveLoading = createSelector(
  selectObjectiveState,
  (s) => s.loading
);

export const selectObjectiveError = createSelector(
  selectObjectiveState,
  (s) => s.error
);

export const selectAllObjectives = createSelector(
  selectObjectiveState,
  (s) => s.data
);

export const selectSelectedObjData = createSelector(
  selectObjectiveState,
  (s) => s.selectedObjData
);

/** Derived: get evaluation data for a specific objective + review period */
export const selectObjectiveEvaluation = (
  empAppraisalObjectiveId: string,
  reviewPeriodId: string
) => createSelector(
  selectSelectedObjData,
  (data) => data[empAppraisalObjectiveId]?.[reviewPeriodId] ?? null
);

/** Derived: objectives submitted by employee this quarter */
export const selectSubmittedObjectives = createSelector(
  selectAllObjectives,
  (objectives) => objectives.filter((o: IObjectiveData) => o.isEmpSubmittedQuarter)
);

/** Derived: objectives reviewed by manager */
export const selectManagerReviewedObjectives = createSelector(
  selectAllObjectives,
  (objectives) => objectives.filter((o: IObjectiveData) => o.isMgrReviewedQuarter)
);
