/* eslint-disable no-param-reassign */
import { createSlice } from '@reduxjs/toolkit';
import { AuthState } from './authTypes';
import addAuthReducers from './authReducers';
import { clearStorage, removeAllCookies } from '@/utils/browserStorage';

const initialState: AuthState = {
  loading: 'idle',
  tokenData: null,
  error: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state: AuthState) => {
      state.loading = 'idle';
      state.tokenData = null;
      state.error = null;
      clearStorage();
      removeAllCookies();
    }
  },
  extraReducers: addAuthReducers
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
