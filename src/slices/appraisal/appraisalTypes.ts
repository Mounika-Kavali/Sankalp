import {
  AppraisalComment,
  EmpAppraisalDetail,
  EmpAppraisalRequest,
  IOverallRatingsData,
  ISharedPerformanceReview,
  ReviewPeriod
} from '@/interfaces/pms';

export type LoadingState = 'idle' | 'pending' | 'succeeded' | 'failed';

export interface AppraisalDataState {
  loading: LoadingState;
  error: string | null;
  empSelectedAppraisalData: EmpAppraisalDetail | null;
  empAllAppraisalRequests: EmpAppraisalRequest[];
  reviewPeriods: ReviewPeriod[];
  overallRatingsData: IOverallRatingsData[];
  quartersApprovedByManager: {
    reviewPeriodId: string;
    acceptanceOfAppraisal: string;
  }[];
  appraisalComments: AppraisalComment[];
  sharedPerformanceData: {
    empPerformanceReviewersList: ISharedPerformanceReview[];
    allReviewersList: ISharedPerformanceReview[];
    reviewInvitesList: ISharedPerformanceReview[];
  };
}
