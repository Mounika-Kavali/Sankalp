/* eslint-disable import/prefer-default-export */
import { createAsyncThunk } from '@reduxjs/toolkit';
import { JWTPayload, decodeJwt } from 'jose';
import axios from 'axios';
import httpService from '@/services/httpService';
import { setCookie, setItemInStorage } from '@/utils/browserStorage';
import * as CONSTANTS from '@/constants/key-names';
import { ERROR_MESSAGES } from '@/constants/messages';
import { ToasterReduxType } from '@/constants/enum';
import { showToast } from '@/slices/toaster/toasterSlice';

const getErrorMessage = (err: unknown, defaultMessage: string): string => {
  if (axios.isAxiosError(err) && err.response?.data?.message) {
    return err.response.data.message;
  }
  return defaultMessage;
};

export const authTokenAction = createAsyncThunk<JWTPayload, string>(
  'auth/generateToken',
  async (msIdToken, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.post(`/generate-token`, {
        token: msIdToken
      });

      const { newToken } = response.data.data;
      const decodedToken = decodeJwt(newToken);

      setItemInStorage(CONSTANTS.JWT_TOKEN, newToken);
      setCookie(CONSTANTS.JWT_TOKEN, newToken, 1);

      return decodedToken;
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.FETCH('token'));
      const detailedError = ERROR_MESSAGES.FETCH(`token: ${err}`);

      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(detailedError);
    }
  }
);
