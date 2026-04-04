import { createSlice } from '@reduxjs/toolkit';
import { ReportsState } from './reportsTypes';
import addReportsReducers from './reportsReducers';

const initialState: ReportsState = {
  loading: 'idle',
  reports: null,
  menuItems: [],
  error: null
};

const reportsSlice = createSlice({
  name: 'reports',
  initialState,
  reducers: {},
  extraReducers: addReportsReducers
});

export default reportsSlice.reducer;
