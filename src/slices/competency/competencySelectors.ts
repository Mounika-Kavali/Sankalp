import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store/rootReducer';

const selectCompetencyState = (state: RootState) => state.competency;

export const selectCompetencyLoading = createSelector(
  selectCompetencyState,
  (s) => s.loading
);

export const selectCompetencyError = createSelector(
  selectCompetencyState,
  (s) => s.error
);

export const selectComProDetails = createSelector(
  selectCompetencyState,
  (s) => s.comProDetails
);

export const selectCompetencyCategories = createSelector(
  selectCompetencyState,
  (s) => s.competencyCategories
);

export const selectCategoriesLoading = createSelector(
  selectCompetencyState,
  (s) => s.categoriesLoading
);

export const selectSelectedCompetencyData = createSelector(
  selectCompetencyState,
  (s) => s.selectedCompetencyData
);

/** Derived: get evaluation data for a specific competency + review period */
export const selectCompetencyEvaluation = (
  empComProImprovementId: string,
  reviewPeriodId: string
) => createSelector(
  selectSelectedCompetencyData,
  (data) => data[empComProImprovementId]?.[reviewPeriodId] ?? null
);
