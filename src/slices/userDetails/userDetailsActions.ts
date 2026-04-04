/* eslint-disable max-len */
import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import httpService from '@/services/httpService';
import { ERROR_MESSAGES } from '@/constants/messages';
import { UserDetails } from './userDetailsTypes';

const getErrorMessage = (err: unknown, defaultMessage: string): string => {
  if (axios.isAxiosError(err) && err.response?.data?.message) {
    return err.response.data.message;
  }
  return (err as Error).message ?? defaultMessage;
};

// eslint-disable-next-line import/prefer-default-export
export const fetchUserDetailsAction = createAsyncThunk<UserDetails, string, { rejectValue: string }>(
  'userDetails/fetchDetails',
  async (employeeId, { rejectWithValue }) => {
    try {
      const response = await httpService.get(`/user-details/${employeeId}`);
      return response.data.data;
    } catch (err) {
      const errorMessage = getErrorMessage(err, ERROR_MESSAGES.FETCH('user details'));
      return rejectWithValue(errorMessage);
    }
  }
);
