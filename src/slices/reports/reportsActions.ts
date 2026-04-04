/* eslint-disable max-len */
import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { AppThunk } from '@/store';
import { ReportDetails } from '@/interfaces/reportsInterface';
import httpService from '@/services/httpService';
import { baseURL, menuItems } from '@/constants/APIs';
import { ERROR_MESSAGES } from '@/constants/messages';

export interface MenuItem {
  menuId: string;
  menuName: string;
  menuPath: string;
}

const getErrorMessage = (err: unknown, defaultMessage: string): string => {
  if (axios.isAxiosError(err) && err.response?.data?.message) {
    return err.response.data.message;
  }
  return (err as Error).message ?? defaultMessage;
};

export const fetchReportsInternalThunk = createAsyncThunk<ReportDetails[], { url: string; params: string }>(
  'reports/fetchReports',
  async ({ url, params }, { rejectWithValue }) => {
    try {
      const response = await httpService.get(`${baseURL}/${url}?${params}`);
      return response.data.data;
    } catch (err) {
      const errorMessage = getErrorMessage(err, ERROR_MESSAGES.FETCH('reports'));
      return rejectWithValue(errorMessage);
    }
  }
);

export const fetchReportMenuItemsThunk = createAsyncThunk<MenuItem[], string>(
  'reports/fetchMenuItems',
  async (roleId, { rejectWithValue }) => {
    try {
      const response = await httpService.get(`${menuItems}?parentName=Report&roleId=${roleId}`);
      return response.data.data ?? response.data ?? [];
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, ERROR_MESSAGES.FETCH('report menu items')));
    }
  }
);

export const fetchReportsAction = (url: string, params: string): AppThunk => async (dispatch) => dispatch(fetchReportsInternalThunk({ url, params }));
