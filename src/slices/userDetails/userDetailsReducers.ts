/* eslint-disable no-param-reassign */
import { ActionReducerMapBuilder, PayloadAction } from '@reduxjs/toolkit';
import { UserDetailsState, UserDetails } from './userDetailsTypes';
import { fetchUserDetailsAction } from './userDetailsActions';

const addUserExtraReducers = (builder: ActionReducerMapBuilder<UserDetailsState>) => {
  builder
    .addCase(fetchUserDetailsAction.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(fetchUserDetailsAction.fulfilled, (state, action: PayloadAction<UserDetails>) => {
      state.loading = false;
      state.data = action.payload;
    })
    .addCase(fetchUserDetailsAction.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload ?? 'An unknown error occurred';
    });
};

export default addUserExtraReducers;
