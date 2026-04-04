import { IObjectiveData } from '@/interfaces/objectInterface';

export interface IRawObjectiveApiResponse {
  selfAppraisal?: {
    reviewPeriodId?: string;
    objectivePerformanceId?: string;
    employeeObjectiveDetailId?: string;
    achievementDate?: string;
    howDidYouAchieve?: string;
    whatWentWell?: string;
    whatCouldHaveGoneBetter?: string;
    comment?: string;
    rating?: string;
  };
  reviewAppraisal?: Array<{
    objectivePerformanceReviewId?: string;
    reviewPeriodId?: string;
    comment?: string;
    rating?: string;
    mgrDetails?: {
      employeeId?: string;
      displayName?: string;
    };
  }>;
}

export type LoadingState = 'idle' | 'pending' | 'succeeded' | 'failed';

export interface ObjectivesState {
  loading: LoadingState;
  data: IObjectiveData[];
  selectedObjData: Record<string, Record<string, IObjectiveData>>;
  error: string | null;
}
