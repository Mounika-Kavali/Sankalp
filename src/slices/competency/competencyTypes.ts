import {
  CompetencyCategoryType,
  ComProMapType,
  ICompetencyData
} from '@/interfaces/pms';

export interface IRawCompetencyApiResponse {
  selfAppraisal?: {
    reviewPeriodId?: string;
    competencyRatingId?: string;
    empComProImprovementId?: string;
    achievementDate?: string;
    howDidYouAchieve?: string;
    whatWentWell?: string;
    whatCouldHaveGoneBetter?: string;
    comments?: string;
    rating?: string;
  };
  reviewAppraisal?: Array<{
    competencyRatingId?: string;
    reviewPeriodId?: string;
    comments?: string;
    rating?: string;
    mgrDetails?: {
      employeeId?: string;
      displayName?: string;
    };
  }>;
}

export type LoadingState = 'idle' | 'pending' | 'succeeded' | 'failed';

export interface CompetencyState {
  loading: LoadingState;
  data: ICompetencyData[];
  selectedCompetencyData: Record<string, Record<string, ICompetencyData>>;
  competencyCategories: CompetencyCategoryType[];
  comProDetails: ComProMapType[];
  categoriesLoading: LoadingState;
  categoriesError: string | null;
  error: string | null;
}
