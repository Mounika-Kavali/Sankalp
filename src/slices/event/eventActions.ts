/* eslint-disable max-len */
import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { AppThunk } from '@/store';
import {
  IEmpEventQA,
  IEmpEventSchedule,
  IEmployeeEvent,
  IEventData
} from '@/interfaces/eventInterface';
import httpService from '@/services/httpService';
import { showToast } from '@/slices/toaster/toasterSlice';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/constants/messages';
import { ToasterReduxType } from '@/constants/enum';
import { eventsAPI, oneOnOnesAPI } from '@/constants/APIs';

const getErrorMessage = (err: unknown, defaultMessage: string): string => {
  if (axios.isAxiosError(err) && err.response?.data?.message) {
    return err.response.data.message;
  }
  return defaultMessage;
};

export const fetchEventRelatedDataAction = createAsyncThunk<IEventData, void>(
  'event/fetchRelatedData',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.get(`${eventsAPI}/eventRelatedData`);
      // This line is now fixed to prevent a TypeError
      const { data } = response?.data || {};
      if (data && Array.isArray(data.eventsData) && Array.isArray(data.daysOptions) && Array.isArray(data.recurrencePatternOptions)) {
        return data as IEventData;
      }
      throw new Error('Invalid response data');
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.FETCH('event-related data'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.FETCH(`event-related data: ${err}`));
    }
  }
);

export const fetchEmployeeOneOnOneEventsThunk = createAsyncThunk<IEmployeeEvent[], { eventId: string; employeeId: string }>(
  'event/fetchEmployeeOneOnOneEvents',
  async ({ eventId, employeeId }, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.get(`${oneOnOnesAPI}/empEvents/${eventId}/${employeeId}`);
      return response?.data?.data;
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.FETCH('employee one-on-one events'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.FETCH(`employee one-on-one events: ${err}`));
    }
  }
);

export const fetchEmployeeOneOnOneEventsAction = (eventId: string, employeeId: string): AppThunk => async (dispatch) => dispatch(fetchEmployeeOneOnOneEventsThunk({ eventId, employeeId }));

export const createOneOnOneEventAction = createAsyncThunk<{ empEventId: string }, IEmpEventSchedule>(
  'event/createOneOnOne',
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.post(`${oneOnOnesAPI}/newEvent`, payload);
      dispatch(showToast({ message: SUCCESS_MESSAGES.CREATE('One on One event'), type: ToasterReduxType.SUCCESS }));
      return { empEventId: response?.data?.data?.createdEmpEventDetails?.empEventId };
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.CREATE('One on One event'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.CREATE(`One on One event: ${err}`));
    }
  }
);

export const updateOneOnOneEventAction = createAsyncThunk<{ empEventId: string }, IEmpEventSchedule>(
  'event/updateOneOnOne',
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.post(`${oneOnOnesAPI}/newEvent`, payload);
      dispatch(showToast({ message: SUCCESS_MESSAGES.UPDATE('One on One event'), type: ToasterReduxType.SUCCESS }));
      return { empEventId: response?.data?.data?.updatedEmpEventDetails?.empEventId };
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.UPDATE('One on One event'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.UPDATE(`One on One event: ${err}`));
    }
  }
);

export const fetchOneOnOneEventQAAction = createAsyncThunk<IEmpEventQA, string>(
  'event/fetchOneOnOneQA',
  async (empStatusId, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.get(`${oneOnOnesAPI}/empEventQA/${empStatusId}`);
      return response?.data?.data;
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.FETCH('One on One Q&A'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.FETCH(`One on One Q&A: ${err}`));
    }
  }
);

export const updateOneOnOneEventQAAction = createAsyncThunk<IEmpEventQA, IEmpEventQA>(
  'event/updateOneOnOneQA',
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.post(`${oneOnOnesAPI}/empEventQA`, payload);
      dispatch(showToast({ message: SUCCESS_MESSAGES.SAVE('One on One Q&A'), type: ToasterReduxType.SUCCESS }));
      return response?.data?.data as IEmpEventQA;
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.UPDATE('One on One Q&A'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.UPDATE(`One on One Q&A: ${err}`));
    }
  }
);
