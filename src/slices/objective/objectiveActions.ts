/* eslint-disable @typescript-eslint/no-explicit-any */
import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { AppThunk } from '@/store';
import { ICreateObjectiveData, IObjectiveData, IUpdateObjectiveData } from '@/interfaces/objectInterface';
import { IRawObjectiveApiResponse } from './objectiveTypes';
import httpService from '@/services/httpService';
import { showToast } from '@/slices/toaster/toasterSlice';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/constants/messages';
import { ToasterReduxType } from '@/constants/enum';
import { appraisalObjectivesAPI, objPerformanceEvalReviewAPI, objPerformanceEvaluationAPI } from '@/constants/APIs';

const getErrorMessage = (err: unknown, defaultMessage: string): string => {
  if (axios.isAxiosError(err) && err.response?.data?.message) {
    return err.response.data.message;
  }
  return defaultMessage;
};

export const fetchObjectivesThunk = createAsyncThunk<
  IObjectiveData[],
  { appraisalId: string; params?: { employeeId: string; reviewPeriodId: string } }
>('objective/fetchObjectives', async ({ appraisalId, params }, { dispatch, rejectWithValue }) => {
  try {
    let fullUrl = `${appraisalObjectivesAPI}/${appraisalId}`;
    if (params?.employeeId && params?.reviewPeriodId) {
      const queryParams = new URLSearchParams({
        employeeId: params.employeeId,
        reviewPeriodId: params.reviewPeriodId
      });
      fullUrl += `?${queryParams.toString()}`;
    }
    const response = await httpService.get(fullUrl);
    return response.status === 204 ? [] : response.data?.data || [];
  } catch (err) {
    const userMessage = getErrorMessage(err, 'Error while fetching goals');
    dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
    return rejectWithValue(ERROR_MESSAGES.FETCH(`goals: ${err}`));
  }
});

export const fetchObjectivesAction = (appraisalId: string, params?:
  { employeeId: string;
    reviewPeriodId: string }): AppThunk => async (dispatch) => dispatch(
  fetchObjectivesThunk({ appraisalId, params })
);

export const fetchObjectivePerformanceEvaluationThunk = createAsyncThunk<
  IRawObjectiveApiResponse,
  { empAppraisalObjectiveId: string; empQuarterId: string; currentUserId: string }
>('objective/fetchEvaluation', async ({ empAppraisalObjectiveId, empQuarterId }, { dispatch, rejectWithValue }) => {
  try {
    const response = await httpService.get(`${objPerformanceEvaluationAPI}/${empAppraisalObjectiveId}/${empQuarterId}`);
    return response?.data?.data;
  } catch (err) {
    const userMessage = getErrorMessage(err, ERROR_MESSAGES.FETCH('goal performance evaluation'));
    dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
    return rejectWithValue(ERROR_MESSAGES.FETCH(`goal performance evaluation: ${err}`));
  }
});

export const fetchObjectivePerformanceEvaluationAction = (
  empAppraisalObjectiveId: string,
  empQuarterId: string,
  currentUserId: string
): AppThunk => async (dispatch) => dispatch(fetchObjectivePerformanceEvaluationThunk(
  { empAppraisalObjectiveId, empQuarterId, currentUserId }
));

export const createObjectivePerformanceAction = createAsyncThunk<any, ICreateObjectiveData>(
  'objective/createPerformance',
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.post(objPerformanceEvaluationAPI, payload);
      dispatch(showToast({ message: SUCCESS_MESSAGES.CREATE('Goal performance details'), type: ToasterReduxType.SUCCESS }));
      return response?.data?.data?.newObjectiveAppraisalDetails ?? {};
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.CREATE('Goal performance details'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.CREATE(`goal performance: ${err}`));
    }
  }
);

export const updateObjectivePerformanceThunk = createAsyncThunk<
  any,
  { empObjectivesCommentId: string; payload: IUpdateObjectiveData }
>('objective/updatePerformance', async ({ empObjectivesCommentId, payload }, { dispatch, rejectWithValue }) => {
  try {
    const response = await httpService.post(`${objPerformanceEvaluationAPI}/${empObjectivesCommentId}`, payload);
    dispatch(showToast({ message: SUCCESS_MESSAGES.UPDATE('Goal performance details'), type: ToasterReduxType.SUCCESS }));
    return response?.data?.data;
  } catch (err) {
    const userMessage = getErrorMessage(err, ERROR_MESSAGES.UPDATE('Goal performance details'));
    dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
    return rejectWithValue(ERROR_MESSAGES.UPDATE(`goal performance: ${err}`));
  }
});

export const updateObjectivePerformanceAction = (
  empObjectivesCommentId: string,
  payload: IUpdateObjectiveData
): AppThunk => async (dispatch) => dispatch(
  updateObjectivePerformanceThunk({ empObjectivesCommentId, payload })
);

export interface ICreateObjectiveDataWithUser extends
ICreateObjectiveData { currentUserId: string; }

export const createObjectivePerformanceReviewAction = createAsyncThunk<ICreateObjectiveData,
 ICreateObjectiveDataWithUser>(
   'objective/createReview',
   async (payload, { dispatch, rejectWithValue }) => {
     try {
       const response = await httpService.post(objPerformanceEvalReviewAPI, payload);
       dispatch(showToast({ message: SUCCESS_MESSAGES.CREATE('goal performance review'), type: ToasterReduxType.SUCCESS }));
       return response?.data?.data?.newObjectiveAppraisalReviewDetails ?? {};
     } catch (err) {
       const userMessage = getErrorMessage(err, ERROR_MESSAGES.CREATE('goal performance review'));
       dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
       return rejectWithValue(ERROR_MESSAGES.CREATE(`goal review: ${err}`));
     }
   }
 );

export const updateObjectivePerformanceReviewThunk = createAsyncThunk<
  any,
  { mgrObjectivesCommentId: string; payload: IUpdateObjectiveData }
>('objective/updateReview', async ({ mgrObjectivesCommentId, payload }, { dispatch, rejectWithValue }) => {
  try {
    const response = await httpService.post(`${objPerformanceEvalReviewAPI}/${mgrObjectivesCommentId}`, payload);
    dispatch(showToast({ message: SUCCESS_MESSAGES.UPDATE('goal performance review'), type: ToasterReduxType.SUCCESS }));
    return response?.data?.data;
  } catch (err) {
    const userMessage = getErrorMessage(err, ERROR_MESSAGES.UPDATE('goal performance review'));
    dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
    return rejectWithValue(ERROR_MESSAGES.UPDATE(`goal review: ${err}`));
  }
});

export const updateObjectivePerformanceReviewAction = (
  mgrObjectivesCommentId: string,
  payload: IUpdateObjectiveData
): AppThunk => async (dispatch) => dispatch(updateObjectivePerformanceReviewThunk(
  { mgrObjectivesCommentId, payload }
));
