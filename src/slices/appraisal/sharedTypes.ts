export interface SubmitReviewPayload {
  appraisalId?: string;
  sharedReviewId?: string;
  comments: string;
  assignedBy?: string;
  ratings?: number;
  reviewPeriodId: string;
}
