import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { EmpAppraisalDetail, ReviewPeriod } from '@/interfaces/pms';

interface AppraisalButtonState {
  empSelectedAppraisalData: EmpAppraisalDetail | null;
  reviewPeriods: ReviewPeriod[];
  isCompetencyUpdatedForResubmit: boolean;
}

const initialState: AppraisalButtonState = {
  empSelectedAppraisalData: null,
  reviewPeriods: [],
  isCompetencyUpdatedForResubmit: false
};

const appraisalButtonSlice = createSlice({
  name: 'appraisalButton',
  initialState,
  reducers: {
    setCompetencyUpdateStatus: (state, action: PayloadAction<boolean>) => ({
      ...state,
      isCompetencyUpdatedForResubmit: action.payload
    }),
    resetCompetencyUpdateStatus: (state) => ({
      ...state,
      isCompetencyUpdatedForResubmit: false
    }),
    setEmpSelectedAppraisalData: (state, action: PayloadAction<EmpAppraisalDetail | null>) => ({
      ...state,
      empSelectedAppraisalData: action.payload
    }),
    setReviewPeriods: (state, action: PayloadAction<ReviewPeriod[]>) => ({
      ...state,
      reviewPeriods: action.payload
    })
  }
});

export const {
  setCompetencyUpdateStatus,
  resetCompetencyUpdateStatus,
  setEmpSelectedAppraisalData,
  setReviewPeriods
} = appraisalButtonSlice.actions;

export default appraisalButtonSlice.reducer;
