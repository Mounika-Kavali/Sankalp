/* eslint-disable max-len */
import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { ISharePerformanceData, ISharedPerformanceReview } from '@/interfaces/pms';
import httpService from '@/services/httpService';
import { showToast } from '@/slices/toaster/toasterSlice';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/constants/messages';
import { ToasterReduxType } from '@/constants/enum';
import { sharedAppraisalAPI } from '@/constants/APIs';
import { SubmitReviewPayload } from './sharedTypes';

const getErrorMessage = (err: unknown, defaultMessage: string): string => {
  if (axios.isAxiosError(err) && err.response?.data?.message) {
    return err.response.data.message;
  }
  return defaultMessage;
};

export const createSharedReviewAction = createAsyncThunk<ISharedPerformanceReview, ISharePerformanceData>(
  'sharedAppraisal/createReview',
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.post(`${sharedAppraisalAPI}/createReviewer`, payload);
      dispatch(showToast({ message: SUCCESS_MESSAGES.CREATE('shared review'), type: ToasterReduxType.SUCCESS }));
      return response.data.data.newSharedReviewRecords;
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.CREATE('shared review'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(getErrorMessage(err, ERROR_MESSAGES.CREATE(`shared review: ${err}`)));
    }
  }
);

export const fetchAllReviewersByEmpIdAction = createAsyncThunk<ISharedPerformanceReview[], string>(
  'sharedAppraisal/fetchAllReviewers',
  async (employeeId, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.get(`${sharedAppraisalAPI}/allReviewers/${employeeId}`);
      return response.data.data ?? [];
    } catch (err) {
      const userMessage = ERROR_MESSAGES.FETCH('reviewers list');
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.FETCH(`reviewers list: ${err}`));
    }
  }
);

export const submitSharedReviewAction = createAsyncThunk<boolean, SubmitReviewPayload>(
  'sharedAppraisal/submitReview',
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      await httpService.post(`${sharedAppraisalAPI}/submitReview`, payload);
      dispatch(showToast({ message: SUCCESS_MESSAGES.SUBMIT('shared performance review'), type: ToasterReduxType.SUCCESS }));
      return true;
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.SUBMIT('shared performance review'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(getErrorMessage(err, ERROR_MESSAGES.SUBMIT(`shared performance review: ${err}`)));
    }
  }
);

export const fetchReviewInvitesAction = createAsyncThunk<ISharedPerformanceReview[], string>(
  'sharedAppraisal/fetchReviewInvites',
  async (employeeId, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.get(`${sharedAppraisalAPI}/reviewInvites/${employeeId}`);
      return response.data.data ?? [];
    } catch (err) {
      const userMessage = ERROR_MESSAGES.FETCH('review invites');
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.FETCH(`review invites: ${err}`));
    }
  }
);

export const fetchReviewersByAppraisalIdAction = createAsyncThunk<ISharedPerformanceReview[], string>(
  'sharedAppraisal/fetchEmpReviewers',
  async (empAppraisalRequestId, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.get(`${sharedAppraisalAPI}/empReviewers/${empAppraisalRequestId}`);
      return response.data.data ?? [];
    } catch (err) {
      const userMessage = ERROR_MESSAGES.FETCH('reviewers list');
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.FETCH(`reviewers list: ${err}`));
    }
  }
);

export const cancelSharedReviewAction = createAsyncThunk<{ sharedReviewId: string }, { sharedReviewId: string; reasonForCancellation: string; }>(
  'sharedAppraisal/cancelReview',
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.post(`${sharedAppraisalAPI}/cancelReviewer`, payload);
      dispatch(showToast({ message: SUCCESS_MESSAGES.DELETE('shared review'), type: ToasterReduxType.SUCCESS }));
      return response.data.data;
    } catch (err) {
      const userMessage = ERROR_MESSAGES.DELETE('shared review');
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.DELETE(`shared review: ${err}`));
    }
  }
);
