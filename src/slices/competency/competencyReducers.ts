import { ActionReducerMapBuilder, PayloadAction, Action } from '@reduxjs/toolkit';
import { CompetencyState } from './competencyTypes';
import { IComAppraiserReviewData, ICompetencyData } from '@/interfaces/pms';
import { EMPLOYEEID } from '@/constants/key-names';
import {
  fetchAllCompetencyRelatedDataThunk,
  fetchCompetencyPerformanceEvaluationThunk,
  createCompetencyPerformanceAction,
  updateCompetencyPerformanceThunk,
  createCompetencyPerformanceReviewAction,
  updateCompetencyPerformanceReviewThunk,
  fetchCompetencyCategoriesAction
} from './competencyActions';

type appraisalRatings = "5" | "4" | "3" | "2" | "1";

const addCompetencyReducers = (builder: ActionReducerMapBuilder<CompetencyState>) => {
  builder
    .addCase(fetchAllCompetencyRelatedDataThunk.fulfilled, (state, action) => ({
      ...state,
      comProDetails: action.payload
    }))
    .addCase(fetchCompetencyPerformanceEvaluationThunk.fulfilled, (state, action) => {
      if (!action.payload) return state;
      const { selfAppraisal = {}, reviewAppraisal = [] } = action.payload;
      const empComProImprovementId = selfAppraisal?.empComProImprovementId ?? '';
      const reviewPeriodId = selfAppraisal?.reviewPeriodId ?? '';

      if (!empComProImprovementId || !reviewPeriodId) return state;

      const loginId = localStorage.getItem(EMPLOYEEID) || "";
      const appraiserReviews = (reviewAppraisal || [])
        .map((review) => ({
          mgrCompetencyCommentId: review?.competencyRatingId ?? '',
          appraiserComments: review?.comments ?? '',
          appraiserRating:
            review?.rating && ['5', '4', '3', '2', '1', '0'].includes(review.rating)
              ? (review.rating as '5' | '4' | '3' | '2' | '1')
              : undefined,
          appraiserId: review?.mgrDetails?.employeeId ?? '',
          appraiserName: review?.mgrDetails?.displayName ?? ''
        }))
        .filter((review): review is IComAppraiserReviewData => !!review.mgrCompetencyCommentId
        && review.appraiserRating !== undefined);

      const currentAppraiserId = appraiserReviews.find((review) => review.appraiserId === loginId);
      const competenciesData: ICompetencyData = {
        empComProImprovementId,
        empCompetencyCommentId: selfAppraisal?.competencyRatingId ?? '',
        mgrCompetencyCommentId: currentAppraiserId?.mgrCompetencyCommentId || '',
        reviewPeriodId,
        comments: selfAppraisal?.comments ?? '',
        rating:
          selfAppraisal?.rating && ['5', '4', '3', '2', '1', '0'].includes(selfAppraisal.rating)
            ? (selfAppraisal.rating as ICompetencyData['rating'])
            : undefined,
        appraiserReviews
      };

      return {
        ...state,
        selectedCompetencyData: {
          ...state.selectedCompetencyData,
          [empComProImprovementId]: {
            ...state.selectedCompetencyData[empComProImprovementId],
            [reviewPeriodId]: competenciesData
          }
        }
      };
    })
    .addCase(createCompetencyPerformanceAction.fulfilled, (state, action) => {
      const newCompetencyData = action.payload;
      const { empComProImprovementId, reviewPeriodId, empCompetencyCommentId } = newCompetencyData;
      if (!empComProImprovementId || !reviewPeriodId || !empCompetencyCommentId) return state;

      const existingPeriodData = state.selectedCompetencyData[empComProImprovementId]
        ?.[reviewPeriodId] || {};

      return {
        ...state,
        selectedCompetencyData: {
          ...state.selectedCompetencyData,
          [empComProImprovementId]: {
            ...state.selectedCompetencyData[empComProImprovementId],
            [reviewPeriodId]: { ...existingPeriodData, ...newCompetencyData }
          }
        }
      };
    })
    .addCase(updateCompetencyPerformanceThunk.fulfilled, (state, action) => {
      const updatedData = action.payload;
      const { empComProImprovementId, reviewPeriodId } = updatedData;
      if (!empComProImprovementId || !reviewPeriodId) return state;

      const existingPeriodData = state.selectedCompetencyData[empComProImprovementId]
        ?.[reviewPeriodId] || {};

      return {
        ...state,
        selectedCompetencyData: {
          ...state.selectedCompetencyData,
          [empComProImprovementId]: {
            ...state.selectedCompetencyData[empComProImprovementId],
            [reviewPeriodId]: { ...existingPeriodData, ...updatedData }
          }
        }
      };
    })
    .addCase(createCompetencyPerformanceReviewAction.fulfilled, (state, action) => {
      const newReviewData = action.payload;
      const { empComProImprovementId, reviewPeriodId } = newReviewData;
      if (!empComProImprovementId || !reviewPeriodId) return state;

      const existingData = state.selectedCompetencyData[empComProImprovementId]
        ?.[reviewPeriodId] || {};

      const loginId = localStorage.getItem(EMPLOYEEID) || "";
      const newAppraiserReview: IComAppraiserReviewData = {
        mgrCompetencyCommentId: newReviewData.competencyRatingId || '',
        appraiserComments: newReviewData.comment || '',
        appraiserRating: (newReviewData.rating && ['5', '4', '3', '2', '1'].includes(newReviewData.rating)
          ? newReviewData.rating
          : '1') as appraisalRatings,
        appraiserId: loginId,
        appraiserName: ''
      };

      const existingAppraiserReviews = existingData.appraiserReviews || [];
      const updatedAppraiserReviews = existingAppraiserReviews.some((review) => review.appraiserId
      === loginId)
        ? existingAppraiserReviews.map((review) => (review.appraiserId
          === loginId ? newAppraiserReview : review))
        : [...existingAppraiserReviews, newAppraiserReview];

      const updatedData = {
        ...existingData,
        empComProImprovementId,
        reviewPeriodId,
        mgrCompetencyCommentId: newReviewData.competencyRatingId || '',
        appraiserReviews: updatedAppraiserReviews
      };

      return {
        ...state,
        selectedCompetencyData: {
          ...state.selectedCompetencyData,
          [empComProImprovementId]: {
            ...state.selectedCompetencyData[empComProImprovementId],
            [reviewPeriodId]: updatedData
          }
        }
      };
    })
    .addCase(updateCompetencyPerformanceReviewThunk.fulfilled, (state, action) => {
      const updatedReviewData = action.payload;
      const { empComProImprovementId, reviewPeriodId } = updatedReviewData;
      if (!empComProImprovementId || !reviewPeriodId) return state;

      const existingPeriodData = state.selectedCompetencyData[empComProImprovementId]
        ?.[reviewPeriodId] || {};

      return {
        ...state,
        selectedCompetencyData: {
          ...state.selectedCompetencyData,
          [empComProImprovementId]: {
            ...state.selectedCompetencyData[empComProImprovementId],
            [reviewPeriodId]: { ...existingPeriodData, ...updatedReviewData }
          }
        }
      };
    })
    .addCase(fetchCompetencyCategoriesAction.pending, (state) => ({
      ...state,
      categoriesLoading: true,
      categoriesError: null
    }))
    .addCase(fetchCompetencyCategoriesAction.fulfilled, (state, action) => ({
      ...state,
      categoriesLoading: false,
      competencyCategories: action.payload
    }))
    .addCase(fetchCompetencyCategoriesAction.rejected, (state, action) => ({
      ...state,
      categoriesLoading: false,
      categoriesError: action.payload as string
    }))
    .addMatcher(
      (action: Action) => action.type.startsWith('competency/') && !action.type.includes('Categories') && action.type.endsWith('/pending'),
      (state) => ({ ...state, loading: true, error: null })
    )
    .addMatcher(
      (action: Action) => action.type.startsWith('competency/') && !action.type.includes('Categories') && action.type.endsWith('/fulfilled'),
      (state) => ({ ...state, loading: false, error: null })
    )
    .addMatcher(
      (action): action is PayloadAction<string> => action.type.startsWith('competency/') && !action.type.includes('Categories') && action.type.endsWith('/rejected'),
      (state, action) => ({ ...state, loading: false, error: action.payload })
    );
};

export default addCompetencyReducers;
