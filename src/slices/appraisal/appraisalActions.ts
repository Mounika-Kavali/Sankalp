/* eslint-disable consistent-return */
/* eslint-disable max-len */
import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import {
  AppraisalComment, EmpAppraisalDetail, EmpAppraisalRequest, IOverallRatingsData, ReviewPeriod
} from '@/interfaces/pms';
import httpService from '@/services/httpService';
import { showToast } from '@/slices/toaster/toasterSlice';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/constants/messages';
import { ToasterReduxType } from '@/constants/enum';
import { empAppraisalAPI } from '@/constants/APIs';

const getErrorMessage = (err: unknown, defaultMessage: string): string => {
  if (axios.isAxiosError(err) && err.response?.data?.message) {
    return err.response.data.message;
  }
  return defaultMessage;
};

export const fetchAllAppraisalsAction = createAsyncThunk<EmpAppraisalRequest[], string | undefined>(
  'appraisal/fetchAll',
  async (employeeId, { dispatch, rejectWithValue }) => {
    try {
      const url = employeeId ? `${empAppraisalAPI}/${employeeId}` : empAppraisalAPI;
      const response = await httpService.get(url);
      return response.data;
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.FETCH('appraisals'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.FETCH(`appraisals: ${err}`));
    }
  }
);

export const createAppraisalAction = createAsyncThunk<void, string>(
  'appraisal/create',
  async (assignedTo, { dispatch, rejectWithValue }) => {
    try {
      await httpService.post(empAppraisalAPI, { assignedTo });
      dispatch(showToast({ message: SUCCESS_MESSAGES.CREATE('Appraisal'), type: ToasterReduxType.SUCCESS }));
      dispatch(fetchAllAppraisalsAction());
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.CREATE('appraisal'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(getErrorMessage(err, ERROR_MESSAGES.CREATE(`appraisal: ${err}`)));
    }
  }
);

export const fetchAppraisalDetailsAction = createAsyncThunk<EmpAppraisalDetail, string>(
  'appraisal/fetchDetails',
  async (appraisalId, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.get(`${empAppraisalAPI}/details/${appraisalId}`);
      return response.data;
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.FETCH('appraisal details'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.FETCH(`appraisal details: ${err}`));
    }
  }
);

export const fetchAppraisalCommentsAction = createAsyncThunk<AppraisalComment[], string>(
  'appraisal/fetchComments',
  async (appraisalId, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.get(`${empAppraisalAPI}/tracker/history/${appraisalId}`);
      return response.data;
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.FETCH('internal comments'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.FETCH(`comments: ${err}`));
    }
  }
);

export const addAppraisalCommentAction = createAsyncThunk<AppraisalComment, { appraisalId: string; comment: string; userId: string }>(
  'appraisal/addComment',
  async ({ appraisalId, comment, userId }, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.post(`${empAppraisalAPI}/tracker`, { appraisalId, comment, createdBy: userId });
      dispatch(showToast({ message: SUCCESS_MESSAGES.CREATE('Comment'), type: ToasterReduxType.SUCCESS }));
      return response.data;
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.CREATE('comment'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.CREATE(`comment: ${err}`));
    }
  }
);

export const fetchReviewPeriodsAction = createAsyncThunk<ReviewPeriod[], string>(
  'appraisal/fetchReviewPeriods',
  async (cycleId, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.get(`${empAppraisalAPI}/reviewPeriods/${cycleId}`);
      const formatDate = (dateStr: string): string => new Date(dateStr).toLocaleDateString('en-GB');
      return response.data.map((period: ReviewPeriod) => ({
        ...period,
        startDate: formatDate(period.startDate),
        endDate: formatDate(period.endDate)
      }));
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.FETCH('appraisal review periods'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.FETCH(`review periods: ${err}`));
    }
  }
);

export const fetchOverallPerformanceRatingsAction = createAsyncThunk<IOverallRatingsData[], string>(
  'appraisal/fetchOverallRatings',
  async (appraisalId, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.get(`${empAppraisalAPI}/overallPerformance/${appraisalId}`);
      return response?.data?.data ?? [];
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.FETCH('overall ratings'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.FETCH(`overall ratings: ${err}`));
    }
  }
);
