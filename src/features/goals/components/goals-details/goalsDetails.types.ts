import React from "react";
import {
  Control, FieldErrors, FieldValues, Path, UseFormTrigger
} from "react-hook-form";
import { UserDetails } from "@/slices/userDetails";
import { QuarterActionType, QuarterCompletionFlag } from "@/interfaces/goalsInterface";
import { IObjectiveData } from "@/interfaces/objectInterface";
import { EmpAppraisalDetail, ISharedPerformanceReview, ReviewPeriod } from "@/interfaces/pms";
import { PERFORMANCE_EVALUATION_FIELDS } from "@/constants/modules/pms.constants";

export interface DetailedGoalsDataProps {
 empCurrentAppraisalQuarter?: ReviewPeriod,
  appraisalId: string,
  loginId:string
}
export interface DetailedGoalsActionProps {
  appraisalId: string;
  sharedReviewId: string;
  empSelectedAppraisalData: EmpAppraisalDetail | null;
  empPerformanceReviewersList: ISharedPerformanceReview[];
  fetchedObjectives: IObjectiveData[];
  userDetails: UserDetails | null;
  nextQuarter: ReviewPeriod | null;
  isAtleastOneMgrCompetencyReviewed: boolean;
  isAtleastOneMgrGoalReviewed: boolean;
  validateQuarterReadiness: (_flag: QuarterCompletionFlag, _action: QuarterActionType) => boolean;
  getCompetencyObjectiveGoalsData: () => Promise<void>;
}

export interface StageTransitionMetaProps {
  stageId: number;
  isManagerAction: boolean;
  isApproved: boolean;
  isRejected: boolean;
  empSelectedAppraisalData: EmpAppraisalDetail | null;
  userDetails: UserDetails | null;
  ratings?: number;
  nextQuarter?: ReviewPeriod | null;
}

export interface AccordionQuarterProps {
  quarter: ReviewPeriod,
  isExpanded: boolean,
  onToggle: (_event: React.SyntheticEvent, _newExpandedState: boolean) => void,
  isAccessible: boolean,
  isCurrentEditableQuarter: boolean,
  isApproved: boolean,
  isQuarterPending: boolean,
  renderForm: () => React.ReactNode;
}

export interface CommentDialogProps {
  open: boolean;
  onClose: () => void;
  isAtLeastOneFeedbackGiven: boolean;
  onSubmit?: (_comment: string, _ratings?:number) => Promise<void>;
  isApproved: boolean;
  isRejected: boolean;
}

type PerformanceRating = "5" | "4" | "3" | "2" | "1" | "0";

export interface PerformancEvalBaseFields {
  [PERFORMANCE_EVALUATION_FIELDS.ACHIEVEMENT_DATE]?: string | null;
  [PERFORMANCE_EVALUATION_FIELDS.HOW_DID_YOU_ACHIEVE]?: string;
  [PERFORMANCE_EVALUATION_FIELDS.WHAT_WENT_WELL]?: string;
  [PERFORMANCE_EVALUATION_FIELDS.WHAT_COULD_HAVE_GONE_BETTER]?: string;
  [PERFORMANCE_EVALUATION_FIELDS.RATING]?: PerformanceRating;
  [PERFORMANCE_EVALUATION_FIELDS.COMMENTS]?: string;
  [PERFORMANCE_EVALUATION_FIELDS.APPRAISER_COMMENTS]?: string;
  [PERFORMANCE_EVALUATION_FIELDS.APPRAISER_RATING]?: PerformanceRating;
}

export interface EvaluatedPerformanceDisplayProps<T extends FieldValues> {
  defaultValues: Partial<PerformancEvalBaseFields>;
  appraiserReviewsData: {
    mgrCompetencyCommentId?: string;
    mgrObjectivesCommentId?: string;
    appraiserComments: string;
    appraiserRating: PerformanceRating;
    appraiserId: string;
    appraiserName: string;
  }[];
  ratingOptions: { label: string; value: string | number }[];
  from: string;
  control: Control<T>;
}

interface AppraiserReview {
  mgrCompetencyCommentId?: string;
  mgrObjectivesCommentId?: string;
  appraiserComments: string;
  appraiserRating: PerformanceRating;
  appraiserId: string;
  appraiserName: string;
}

export interface PerformanceEvalFormProps<T extends FieldValues> {
  control: Control<T>;
  from: "competency" | "goal";
  readOnly?: boolean;
  defaultValues?: Partial<PerformancEvalBaseFields>;
  appraiserReviews?: AppraiserReview[];
  isEditing?: boolean;
  isCurrentQuarter?: boolean;
  onSave?: () => void;
  errors?: FieldErrors<T>;
  trigger?: UseFormTrigger<T>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setValue?: (_name: Path<T>, _value: any) => void;
}

export interface SharePerformanceModalProps {
    open: boolean;
    onClose: () => void;
    currentReviewPeriodId: string;
}

export type QuartersApprovedByManager = {
    reviewPeriodId: string;
    acceptanceOfAppraisal: string;
}[];
