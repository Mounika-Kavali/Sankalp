import { createSlice } from '@reduxjs/toolkit';
import { AppraisalDataState } from './appraisalTypes';
import { addAppraisalCases, addAppraisalMatchers } from './appraisalReducers';
import { addSharedAppraisalCases, addSharedAppraisalMatchers } from './sharedReducers';

const initialState: AppraisalDataState = {
  loading: 'idle',
  error: null,
  empSelectedAppraisalData: null,
  empAllAppraisalRequests: [],
  reviewPeriods: [],
  overallRatingsData: [],
  quartersApprovedByManager: [],
  appraisalComments: [],
  sharedPerformanceData: {
    empPerformanceReviewersList: [],
    allReviewersList: [],
    reviewInvitesList: []
  }
};

const appraisalSlice = createSlice({
  name: 'appraisal',
  initialState,
  reducers: {
    clearSelectedAppraisalDetail: (state) => ({
      ...state,
      loading: 'idle' as const,
      empSelectedAppraisalData: null,
      error: null
    })
  },
  extraReducers: (builder) => {
    addAppraisalCases(builder);
    addSharedAppraisalCases(builder);
    addAppraisalMatchers(builder);
    addSharedAppraisalMatchers(builder);
  }
});

export const { clearSelectedAppraisalDetail } = appraisalSlice.actions;
export default appraisalSlice.reducer;
