import { ActionReducerMapBuilder, PayloadAction, Action } from '@reduxjs/toolkit';
import { AppraisalDataState } from './appraisalTypes';
import {
  fetchAllAppraisalsAction,
  fetchAppraisalDetailsAction,
  addAppraisalCommentAction,
  fetchAppraisalCommentsAction,
  fetchReviewPeriodsAction,
  fetchOverallPerformanceRatingsAction
} from './appraisalActions';

export const addAppraisalCases = (builder: ActionReducerMapBuilder<AppraisalDataState>) => {
  builder
    .addCase(fetchAllAppraisalsAction.fulfilled, (state, action) => ({
      ...state,
      empAllAppraisalRequests: action.payload
    }))
    .addCase(fetchAppraisalDetailsAction.fulfilled, (state, action) => ({
      ...state,
      empSelectedAppraisalData: action.payload,
      quartersApprovedByManager: action.payload.approvedQuarters ?? []
    }))
    .addCase(addAppraisalCommentAction.fulfilled, (state, action) => ({
      ...state,
      appraisalComments: [...state.appraisalComments, action.payload]
    }))
    .addCase(fetchAppraisalCommentsAction.fulfilled, (state, action) => ({
      ...state,
      appraisalComments: action.payload
    }))
    .addCase(fetchReviewPeriodsAction.fulfilled, (state, action) => ({
      ...state,
      reviewPeriods: action.payload
    }))
    .addCase(fetchOverallPerformanceRatingsAction.fulfilled, (state, action) => ({
      ...state,
      overallRatingsData: action.payload
    }));
};

export const addAppraisalMatchers = (builder: ActionReducerMapBuilder<AppraisalDataState>) => {
  builder
    .addMatcher(
      (action: Action) => action.type.startsWith('appraisal/') && action.type.endsWith('/pending'),
      (state) => ({ ...state, loading: 'pending' as const, error: null })
    )
    .addMatcher(
      (action: Action) => action.type.startsWith('appraisal/') && action.type.endsWith('/fulfilled'),
      (state) => ({ ...state, loading: 'succeeded' as const, error: null })
    )
    .addMatcher(
      (action): action is PayloadAction<string> => action.type.startsWith('appraisal/') && action.type.endsWith('/rejected'),
      (state, action) => ({ ...state, loading: 'failed' as const, error: action.payload })
    );
};
