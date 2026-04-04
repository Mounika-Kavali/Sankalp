import { createSlice } from '@reduxjs/toolkit';
import { ReportsState } from './reportsTypes';
import addReportsReducers from './reportsReducers';

const initialState: ReportsState = {
  loading: false,
  reports: null,
  error: null
};

const reportsSlice = createSlice({
  name: 'reports',
  initialState,
  reducers: {},
  extraReducers: addReportsReducers
});

export default reportsSlice.reducer;
