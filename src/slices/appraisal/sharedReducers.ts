/* eslint-disable max-len */
import { ActionReducerMapBuilder, PayloadAction, Action } from '@reduxjs/toolkit';
import { AppraisalDataState } from "./appraisalTypes";
import {
  createSharedReviewAction,
  fetchAllReviewersByEmpIdAction,
  fetchReviewInvitesAction,
  fetchReviewersByAppraisalIdAction,
  cancelSharedReviewAction,
  submitSharedReviewAction
} from './sharedActions';

export const addSharedAppraisalCases = (builder: ActionReducerMapBuilder<AppraisalDataState>) => {
  builder
    .addCase(createSharedReviewAction.fulfilled, (state, action) => ({
      ...state,
      sharedPerformanceData: {
        ...state.sharedPerformanceData,
        allReviewersList: [...state.sharedPerformanceData.allReviewersList, action.payload]
      }
    }))
    .addCase(fetchAllReviewersByEmpIdAction.fulfilled, (state, action) => ({
      ...state,
      sharedPerformanceData: {
        ...state.sharedPerformanceData,
        allReviewersList: action.payload
      }
    }))
    .addCase(fetchReviewInvitesAction.fulfilled, (state, action) => ({
      ...state,
      sharedPerformanceData: {
        ...state.sharedPerformanceData,
        reviewInvitesList: action.payload
      }
    }))
    .addCase(fetchReviewersByAppraisalIdAction.fulfilled, (state, action) => ({
      ...state,
      sharedPerformanceData: {
        ...state.sharedPerformanceData,
        empPerformanceReviewersList: action.payload
      }
    }))
    .addCase(cancelSharedReviewAction.fulfilled, (state, action) => ({
      ...state,
      sharedPerformanceData: {
        ...state.sharedPerformanceData,
        allReviewersList: state.sharedPerformanceData.allReviewersList.filter(
          (reviewer) => reviewer.sharedReviewId !== action.payload.sharedReviewId
        )
      }
    }))
    .addCase(submitSharedReviewAction.fulfilled, (state) => state);
};

export const addSharedAppraisalMatchers = (builder: ActionReducerMapBuilder<AppraisalDataState>) => {
  builder
    .addMatcher(
      (action: Action) => action.type.startsWith('sharedAppraisal/') && action.type.endsWith('/pending'),
      (state) => ({ ...state, loading: 'pending' as const, error: null })
    )
    .addMatcher(
      (action: Action) => action.type.startsWith('sharedAppraisal/') && action.type.endsWith('/fulfilled'),
      (state) => ({ ...state, loading: 'succeeded' as const, error: null })
    )
    .addMatcher(
      (action): action is PayloadAction<string> => action.type.startsWith('sharedAppraisal/') && action.type.endsWith('/rejected'),
      (state, action) => ({ ...state, loading: 'failed' as const, error: action.payload })
    );
};
