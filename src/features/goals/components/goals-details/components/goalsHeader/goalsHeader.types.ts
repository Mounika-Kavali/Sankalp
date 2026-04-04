import { EmpAppraisalDetail, ReviewPeriod } from "@/interfaces/pms";

export type AppraisalData = EmpAppraisalDetail;

export interface GoalsHeaderBaseActions {
  onSubmitToAppraiser: () => void;
  onApproveClick: () => void;
  onQuarterApproveClick: () => void;
  onRejectClick: () => void;
  isAtLeastOneFeedbackGiven: boolean;
  onShareRatingsClick: (_isFeedbackSkipped?: boolean) => void;
  onStartSelfRating: () => void;
  nextQuarterForApproval: ReviewPeriod | null;
}

export interface GoalsHeaderProps extends GoalsHeaderBaseActions {}

export interface GoalsHeaderActionsButtonsProps extends GoalsHeaderBaseActions {
  appraisalData: AppraisalData | null;
  isEmployeeAppraisalForm: boolean;
  isSharedEmployeeAppraisalForm: boolean;
  isMainAppraiser: boolean;
  onShareAppraisalModal: () => void;
}
