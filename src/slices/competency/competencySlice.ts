import { createSlice } from '@reduxjs/toolkit';
import { CompetencyState } from './competencyTypes';
import addCompetencyReducers from './competencyReducers';

const initialState: CompetencyState = {
  loading: false,
  data: [],
  selectedCompetencyData: {},
  competencyCategories: [],
  comProDetails: [],
  categoriesLoading: false,
  categoriesError: null,
  error: null
};

const competencySlice = createSlice({
  name: 'competency',
  initialState,
  reducers: {},
  extraReducers: addCompetencyReducers
});

export default competencySlice.reducer;
