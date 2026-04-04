import { createSlice } from '@reduxjs/toolkit';
import { ObjectivesState } from './objectiveTypes';
import addObjectiveReducers from './objectiveReducers';

const initialState: ObjectivesState = {
  loading: 'idle',
  data: [],
  selectedObjData: {},
  error: null
};

const objectiveSlice = createSlice({
  name: 'objective',
  initialState,
  reducers: {},
  extraReducers: addObjectiveReducers
});

export default objectiveSlice.reducer;
