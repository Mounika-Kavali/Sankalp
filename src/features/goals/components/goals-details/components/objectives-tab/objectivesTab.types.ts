import { IObjectiveData } from "@/interfaces/objectInterface";

export interface ObjAccordionProps {
  objective: IObjectiveData;
  expanded: boolean;
  onToggle: () => void;
  appraisalId: string;
  onDelete: () => void;
  onUpdate: () => void;
  isEditingDisabled?: boolean;
  isObjQuarterPending: boolean;
}

export interface ObjectiveDisplayProps {
  objective: IObjectiveData;
}

export interface PerformanceEvaluationFormValues {
  achievementDate: string | null;
  howDidYouAchieve: string;
  whatWentWell: string;
  whatCouldHaveGoneBetter: string;
  comments: string;
  rating: string | undefined;
  appraiserComments: string;
  appraiserRating: string | undefined;
  empObjectivesCommentId: string;
  mgrObjectivesCommentId: string;
}

export interface Objective {
  empAppObjMappingId?: string;
  objectiveName?: string;
  isMgrReviewedQuarter?: boolean;
  isEmpSubmittedQuarter?: boolean;
}

export interface ObjectiveFormProps {
  onClose: () => void;
  onSuccess: () => void;
  onFail: (_errorMessage: string) => void;
  operation: "add" | "edit";
  appraisalId: string;
  objDetails?: IObjectiveData;
  disableActions?: boolean;
}
