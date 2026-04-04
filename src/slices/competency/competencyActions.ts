/* eslint-disable max-len */
import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { AppThunk } from '@/store';
import {
  CompetencyCategoryType,
  ComProMapType,
  ICompetencyData,
  ICompetencyResponseData
} from '@/interfaces/pms';
import { IRawCompetencyApiResponse } from './competencyTypes';
import httpService from '@/services/httpService';
import { showToast } from '@/slices/toaster/toasterSlice';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/constants/messages';
import { ToasterReduxType } from '@/constants/enum';
import {
  comPerformanceEvaluationAPI,
  comPerformanceEvalReviewAPI,
  competencyCategoriesAPI
} from '@/constants/APIs';

export interface CreatePerformancePayload { [key: string]: unknown; }
export interface UpdatePerformancePayload { [key: string]: unknown; }
export interface CreatePerformanceReviewPayload { [key: string]: unknown; }
export interface UpdatePerformanceReviewPayload { [key: string]: unknown; }

const getErrorMessage = (err: unknown, defaultMessage: string): string => {
  if (axios.isAxiosError(err) && err.response?.data?.message) {
    return err.response.data.message;
  }
  return defaultMessage;
};

export const fetchAllCompetencyRelatedDataThunk = createAsyncThunk<
  ComProMapType[],
  { empAppraisalId: string; params?: { employeeId: string; reviewPeriodId: string } }
>('competency/fetchAllRelatedData', async ({ empAppraisalId, params }, { dispatch, rejectWithValue }) => {
  try {
    let fullUrl = `/competencyRelatedData/${empAppraisalId}`;
    if (params?.employeeId && params?.reviewPeriodId) {
      const queryParams = new URLSearchParams({
        employeeId: params.employeeId,
        reviewPeriodId: params.reviewPeriodId
      });
      fullUrl += `?${queryParams.toString()}`;
    }
    const response = await httpService.get(fullUrl);
    return response?.data?.data ?? [];
  } catch (err) {
    const userMessage = getErrorMessage(err, 'Error while fetching competency data');
    dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
    return rejectWithValue(ERROR_MESSAGES.FETCH(`competency data: ${err}`));
  }
});

export const fetchAllCompetencyRelatedDataAction = (empAppraisalId: string, params?: { employeeId: string; reviewPeriodId: string }): AppThunk => async (dispatch) => dispatch(fetchAllCompetencyRelatedDataThunk({ empAppraisalId, params }));

export const fetchCompetencyPerformanceEvaluationThunk = createAsyncThunk<
  IRawCompetencyApiResponse,
  { empComProImprovementId: string; empQuarterId: string; currentUserId: string }
>('competency/fetchEvaluation', async ({ empComProImprovementId, empQuarterId }, { dispatch, rejectWithValue }) => {
  try {
    const response = await httpService.get(`${comPerformanceEvaluationAPI}/${empComProImprovementId}/${empQuarterId}`);
    return response.data.data;
  } catch (err) {
    const userMessage = getErrorMessage(err, ERROR_MESSAGES.FETCH('competency performance evaluation'));
    dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
    return rejectWithValue(ERROR_MESSAGES.FETCH(`competency evaluation: ${err}`));
  }
});

export const fetchCompetencyPerformanceEvaluationAction = (empComProImprovementId: string, empQuarterId: string, currentUserId: string): AppThunk => async (dispatch) => dispatch(fetchCompetencyPerformanceEvaluationThunk({ empComProImprovementId, empQuarterId, currentUserId }));

export const createCompetencyPerformanceAction = createAsyncThunk<ICompetencyData, CreatePerformancePayload>(
  'competency/createPerformance',
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.post(comPerformanceEvaluationAPI, payload);

      if (response?.data?.success === false || response?.data?.error) {
        const errorMessage = ERROR_MESSAGES.CREATE('Competency performance details');
        dispatch(showToast({ message: errorMessage, type: ToasterReduxType.ERROR }));
        return rejectWithValue(errorMessage);
      }

      dispatch(showToast({ message: SUCCESS_MESSAGES.CREATE('Competency performance details'), type: ToasterReduxType.SUCCESS }));
      return response?.data?.data?.newCompetencyAppraisalDetails || {};
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.CREATE('Competency performance details'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.CREATE(`competency performance: ${err}`));
    }
  }
);

export const updateCompetencyPerformanceThunk = createAsyncThunk<ICompetencyData, { empCompetencyCommentId: string; payload: UpdatePerformancePayload }>(
  'competency/updatePerformance',
  async ({ empCompetencyCommentId, payload }, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.post(`${comPerformanceEvaluationAPI}/${empCompetencyCommentId}`, payload);

      if (response?.data?.success === false || response?.data?.error) {
        const errorMessage = ERROR_MESSAGES.UPDATE('Competency performance details');
        dispatch(showToast({ message: errorMessage, type: ToasterReduxType.ERROR }));
        return rejectWithValue(errorMessage);
      }

      dispatch(showToast({ message: SUCCESS_MESSAGES.UPDATE('Competency performance details'), type: ToasterReduxType.SUCCESS }));
      return response?.data?.data;
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.UPDATE('Competency performance details'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.UPDATE(`competency performance: ${err}`));
    }
  }
);

export const updateCompetencyPerformanceAction = (empCompetencyCommentId: string, payload: UpdatePerformancePayload): AppThunk => async (dispatch) => dispatch(updateCompetencyPerformanceThunk({ empCompetencyCommentId, payload }));

export interface CreatePerformanceReviewPayloadWithUser extends CreatePerformanceReviewPayload { currentUserId: string; }

export const createCompetencyPerformanceReviewAction = createAsyncThunk<ICompetencyResponseData, CreatePerformanceReviewPayloadWithUser>(
  'competency/createReview',
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.post(comPerformanceEvalReviewAPI, payload);

      if (response?.data?.success === false || response?.data?.error) {
        const errorMessage = ERROR_MESSAGES.CREATE('competency performance review');
        dispatch(showToast({ message: errorMessage, type: ToasterReduxType.ERROR }));
        return rejectWithValue(errorMessage);
      }

      dispatch(showToast({ message: SUCCESS_MESSAGES.CREATE('competency performance review'), type: ToasterReduxType.SUCCESS }));
      return response.data?.data?.newCompetencyAppraisalReviewDetails || {};
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.CREATE('competency performance review'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.CREATE(`competency review: ${err}`));
    }
  }
);

export const updateCompetencyPerformanceReviewThunk = createAsyncThunk<ICompetencyData, { mgrCompetencyCommentId: string; payload: UpdatePerformanceReviewPayload }>(
  'competency/updateReview',
  async ({ mgrCompetencyCommentId, payload }, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.post(`${comPerformanceEvalReviewAPI}/${mgrCompetencyCommentId}`, payload);

      if (response?.data?.success === false || response?.data?.error) {
        const errorMessage = ERROR_MESSAGES.UPDATE('competency performance review');
        dispatch(showToast({ message: errorMessage, type: ToasterReduxType.ERROR }));
        return rejectWithValue(errorMessage);
      }

      dispatch(showToast({ message: SUCCESS_MESSAGES.UPDATE('competency performance review'), type: ToasterReduxType.SUCCESS }));
      return response.data?.data;
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.UPDATE('competency performance review'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.UPDATE(`competency review: ${err}`));
    }
  }
);

export const updateCompetencyPerformanceReviewAction = (mgrCompetencyCommentId: string, payload: UpdatePerformanceReviewPayload): AppThunk => async (dispatch) => dispatch(updateCompetencyPerformanceReviewThunk({ mgrCompetencyCommentId, payload }));

export const fetchCompetencyCategoriesAction = createAsyncThunk<CompetencyCategoryType[], string>(
  'competency/fetchCategories',
  async (competencyId, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.get(`${competencyCategoriesAPI}/${competencyId}/categories`);
      return response?.data?.data ?? [];
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.FETCH('competency categories'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.FETCH(`competency categories: ${err}`));
    }
  }
);
