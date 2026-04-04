/* eslint-disable no-param-reassign */
import { createSlice } from '@reduxjs/toolkit';
import { UserDetailsState } from './userDetailsTypes';
import addUserExtraReducers from './userDetailsReducers';

const initialState: UserDetailsState = {
  loading: 'idle',
  data: null,
  error: null
};

const userDetailsSlice = createSlice({
  name: 'userDetails',
  initialState,
  reducers: {
    clearUserDetails: (state) => {
      state.data = null;
      state.error = null;
      state.loading = 'idle';
    }
  },
  extraReducers: addUserExtraReducers
});

export const { clearUserDetails } = userDetailsSlice.actions;
export default userDetailsSlice.reducer;
