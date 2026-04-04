import {
  AppraisalComment,
  EmpAppraisalDetail,
  EmpAppraisalRequest,
  IOverallRatingsData,
  ISharedPerformanceReview,
  ReviewPeriod
} from '@/interfaces/pms';

export interface AppraisalDataState {
  loading: boolean;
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
