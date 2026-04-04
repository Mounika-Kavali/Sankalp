/* eslint-disable @typescript-eslint/no-explicit-any */
import { ActionReducerMapBuilder, PayloadAction, Action } from '@reduxjs/toolkit';
import { ObjectivesState } from './objectiveTypes';
import { IAppraiserReviewData, IObjectiveData } from '@/interfaces/objectInterface';
import {
  fetchObjectivesThunk,
  fetchObjectivePerformanceEvaluationThunk,
  createObjectivePerformanceAction,
  updateObjectivePerformanceThunk,
  createObjectivePerformanceReviewAction,
  updateObjectivePerformanceReviewThunk
} from './objectiveActions';

const addObjectiveReducers = (builder: ActionReducerMapBuilder<ObjectivesState>) => {
  builder
    .addCase(fetchObjectivesThunk.fulfilled, (state, action) => ({
      ...state,
      data: action.payload
    }))
    .addCase(fetchObjectivePerformanceEvaluationThunk.fulfilled, (state, action) => {
      const { selfAppraisal = {}, reviewAppraisal = [] } = action.payload;
      const empAppraisalObjectiveId = selfAppraisal?.employeeObjectiveDetailId ?? '';
      const reviewPeriodId = selfAppraisal?.reviewPeriodId ?? '';

      if (!empAppraisalObjectiveId || !reviewPeriodId) return state;

      // currentUserId passed via thunk arg — no localStorage in reducers
      const loginId = action.meta.arg.currentUserId ?? '';
      const appraiserReviews = (reviewAppraisal || [])
        .map((review) => ({
          mgrObjectivesCommentId: review?.objectivePerformanceReviewId ?? '',
          appraiserComments: review?.comment ?? '',
          appraiserRating:
            review?.rating && ['5', '4', '3', '2', '1', '0'].includes(review.rating)
              ? (review.rating as '5' | '4' | '3' | '2' | '1')
              : undefined,
          appraiserId: review?.mgrDetails?.employeeId ?? '',
          appraiserName: review?.mgrDetails?.displayName ?? ''
        }))
        .filter((review): review is IAppraiserReviewData => !!review.mgrObjectivesCommentId);

      const currentAppraiserId = appraiserReviews.find((review) => review.appraiserId === loginId);
      const objectivesData: IObjectiveData = {
        empAppraisalObjectiveId,
        empObjectivesCommentId: selfAppraisal?.objectivePerformanceId ?? '',
        mgrObjectivesCommentId: currentAppraiserId?.mgrObjectivesCommentId || '',
        achievementDate: selfAppraisal?.achievementDate ?? '',
        howDidYouAchieve: selfAppraisal?.howDidYouAchieve ?? '',
        whatWentWell: selfAppraisal?.whatWentWell ?? '',
        whatCouldHaveGoneBetter: selfAppraisal?.whatCouldHaveGoneBetter ?? '',
        comments: selfAppraisal?.comment ?? '',
        rating:
          selfAppraisal?.rating && ['5', '4', '3', '2', '1', '0'].includes(selfAppraisal.rating)
            ? (selfAppraisal.rating as IObjectiveData['rating'])
            : undefined,
        appraiserReviews
      };

      return {
        ...state,
        selectedObjData: {
          ...state.selectedObjData,
          [empAppraisalObjectiveId]: {
            ...state.selectedObjData[empAppraisalObjectiveId],
            [reviewPeriodId]: objectivesData
          }
        }
      };
    })
    .addCase(createObjectivePerformanceAction.fulfilled, (state, action) => {
      const newObjectiveData = action.payload;
      const {
        employeeObjectiveDetailId: empAppraisalObjectiveId, reviewPeriodId,
        objectivePerformanceId: empObjectivesCommentId
      } = newObjectiveData;
      if (!empAppraisalObjectiveId || !reviewPeriodId || !empObjectivesCommentId) return state;

      const existingPeriodData = state.selectedObjData[empAppraisalObjectiveId]
        ?.[reviewPeriodId] || {};

      const normalizedData: IObjectiveData = {
        empAppraisalObjectiveId,
        empObjectivesCommentId,
        achievementDate: newObjectiveData?.achievementDate ?? '',
        howDidYouAchieve: newObjectiveData?.howDidYouAchieve ?? '',
        whatWentWell: newObjectiveData?.whatWentWell ?? '',
        whatCouldHaveGoneBetter: newObjectiveData?.whatCouldHaveGoneBetter ?? '',
        comments: newObjectiveData?.comment ?? '',
        rating: newObjectiveData?.rating && ['5', '4', '3', '2', '1', '0'].includes(newObjectiveData.rating)
          ? (newObjectiveData.rating as IObjectiveData['rating'])
          : undefined,
        appraiserReviews: existingPeriodData.appraiserReviews || []
      };

      return {
        ...state,
        data: state.data.map((objective) => (objective.empAppraisalObjectiveId
          === empAppraisalObjectiveId
          ? { ...objective, isEmpSubmittedQuarter: true }
          : objective)),
        selectedObjData: {
          ...state.selectedObjData,
          [empAppraisalObjectiveId]: {
            ...state.selectedObjData[empAppraisalObjectiveId],
            [reviewPeriodId]: normalizedData
          }
        }
      };
    })
    .addCase(updateObjectivePerformanceThunk.fulfilled, (state, action) => {
      const updatedObjData = action.payload;
      const {
        employeeObjectiveDetailId: empAppraisalObjectiveId,
        reviewPeriodId
      } = updatedObjData;
      if (!empAppraisalObjectiveId || !reviewPeriodId) return state;

      const existingPeriodData = state.selectedObjData[empAppraisalObjectiveId]
        ?.[reviewPeriodId] || {};

      const normalizedUpdatedData = {
        ...existingPeriodData,
        empAppraisalObjectiveId,
        empObjectivesCommentId: updatedObjData.objectivePerformanceId
        || existingPeriodData.empObjectivesCommentId,
        achievementDate: updatedObjData.achievementDate || '',
        howDidYouAchieve: updatedObjData.howDidYouAchieve || '',
        whatWentWell: updatedObjData.whatWentWell || '',
        whatCouldHaveGoneBetter: updatedObjData.whatCouldHaveGoneBetter || '',
        comments: updatedObjData.comment || '',
        rating: updatedObjData.rating && ['5', '4', '3', '2', '1', '0'].includes(updatedObjData.rating)
          ? (updatedObjData.rating as IObjectiveData['rating'])
          : existingPeriodData.rating,
        appraiserReviews: existingPeriodData.appraiserReviews || []
      };

      return {
        ...state,
        selectedObjData: {
          ...state.selectedObjData,
          [empAppraisalObjectiveId]: {
            ...state.selectedObjData[empAppraisalObjectiveId],
            [reviewPeriodId]: normalizedUpdatedData
          }
        }
      };
    })
    .addCase(createObjectivePerformanceReviewAction.fulfilled, (state, action) => {
      const newReviewData = action.payload;
      const {
        objectivePerformanceReviewId: mgrObjectivesCommentId,
        empAppraisalObjectiveId,
        reviewPeriodId
      } = newReviewData;
      if (!empAppraisalObjectiveId || !reviewPeriodId) return state;

      const existingData = state.selectedObjData[empAppraisalObjectiveId]
        ?.[reviewPeriodId] || {};

      // currentUserId passed via thunk arg — no localStorage in reducers
      const loginId = action.meta.arg.currentUserId ?? '';
      const newAppraiserReview: IAppraiserReviewData = {
        mgrObjectivesCommentId: mgrObjectivesCommentId || '',
        appraiserComments: newReviewData.comment || '',
        appraiserRating: newReviewData?.rating && ['5', '4', '3', '2', '1', '0'].includes(newReviewData.rating)
          ? (newReviewData.rating as '5' | '4' | '3' | '2' | '1')
          : '1',
        appraiserId: loginId,
        appraiserName: ''
      };

      const existingAppraiserReviews = existingData.appraiserReviews || [];
      const updatedAppraiserReviews = existingAppraiserReviews.some((r) => r.appraiserId
      === loginId)
        ? existingAppraiserReviews.map((r) => (r.appraiserId === loginId ? newAppraiserReview : r))
        : [...existingAppraiserReviews, newAppraiserReview];

      return {
        ...state,
        data: state.data.map((objective) => (objective.empAppraisalObjectiveId
           === empAppraisalObjectiveId
          ? { ...objective, isMgrReviewedQuarter: true }
          : objective)),
        selectedObjData: {
          ...state.selectedObjData,
          [empAppraisalObjectiveId]: {
            ...state.selectedObjData[empAppraisalObjectiveId],
            [reviewPeriodId]: {
              ...existingData,
              empAppraisalObjectiveId,
              mgrObjectivesCommentId,
              appraiserReviews: updatedAppraiserReviews
            }
          }
        }
      };
    })
    .addCase(updateObjectivePerformanceReviewThunk.fulfilled, (state, action) => {
      const updatedReviewData = action.payload;
      const {
        employeeObjectiveDetailId: empAppraisalObjectiveId,
        reviewPeriodId
      } = updatedReviewData;
      if (!empAppraisalObjectiveId || !reviewPeriodId) return state;

      const existingReviewData = state.selectedObjData[empAppraisalObjectiveId]
        ?.[reviewPeriodId] || {};
      const updatedAppraiserReviews = existingReviewData.appraiserReviews?.map((review) => {
        const updatedReview = updatedReviewData.appraiserReviews?.find(
          (ur: any) => ur.mgrObjectivesCommentId === review.mgrObjectivesCommentId
        );
        return updatedReview ? { ...review, ...updatedReview } : review;
      }) || updatedReviewData.appraiserReviews || [];

      return {
        ...state,
        data: state.data.map((objective) => (objective.empAppraisalObjectiveId
           === empAppraisalObjectiveId
          ? { ...objective, ...updatedReviewData, appraiserReviews: updatedAppraiserReviews }
          : objective)),
        selectedObjData: {
          ...state.selectedObjData,
          [empAppraisalObjectiveId]: {
            ...state.selectedObjData[empAppraisalObjectiveId],
            [reviewPeriodId]: {
              ...existingReviewData,
              ...updatedReviewData,
              appraiserReviews: updatedAppraiserReviews
            }
          }
        }
      };
    })
    .addMatcher(
      (action: Action) => action.type.startsWith('objective/') && action.type.endsWith('/pending'),
      (state) => ({ ...state, loading: 'pending' as const, error: null })
    )
    .addMatcher(
      (action: Action) => action.type.startsWith('objective/') && action.type.endsWith('/fulfilled'),
      (state) => ({ ...state, loading: 'succeeded' as const, error: null })
    )
    .addMatcher(
      (action): action is PayloadAction<string> => action.type.startsWith('objective/') && action.type.endsWith('/rejected'),
      (state, action) => ({ ...state, loading: 'failed' as const, error: action.payload })
    );
};

export default addObjectiveReducers;
