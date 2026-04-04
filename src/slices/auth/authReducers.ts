import { ActionReducerMapBuilder } from '@reduxjs/toolkit';
import { AuthState } from './authTypes';
import { authTokenAction } from './authActions';

const addAuthReducers = (builder: ActionReducerMapBuilder<AuthState>) => {
  builder
    .addCase(authTokenAction.pending, (state) => ({
      ...state,
      loading: true,
      error: null
    }))
    .addCase(authTokenAction.fulfilled, (state, action) => ({
      ...state,
      loading: false,
      tokenData: action.payload,
      error: null
    }))
    .addCase(authTokenAction.rejected, (state, action) => ({
      ...state,
      loading: false,
      tokenData: null,
      error: action.payload as string
    }));
};

export default addAuthReducers;
