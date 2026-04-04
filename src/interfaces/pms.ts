export type ProficiencyData = {
  comProBehMapId: string;
  proficiencyId: string;
  proficiencyType: string;
  proficiencyLevel: string;
  description: string;
};

export type ComProMapType = {
  competencyId: string;
  competencyType: string;
  comDescription?: string;
  currentProficiency?: string;
  currentComProMapid?: string;
  currentProLevel?: string;
  currentProId?: string;
  defaultProficencyId: string;
  proficiencies: ProficiencyData[];
  isEmpSubmittedQuarter?: boolean;
  isMgrReviewedQuarter?: boolean;
};

export interface EmpAppraisalRequest {
  empAppraisalRequestId: string;
  name: string;
  employeeId: string;
  cycleName: string;
  isCycleActive: boolean;
  status: "Pending" | "In Progress" | "Completed" | "Approved" | "Rejected";
  stage: number;
  description: string;
  isAcceptDisabled: boolean;
}

export interface EmpProficiencyData {
  comProBehMapId: string;
  empComProImprovementId?: string;
  competencyId: string;
  proficiencyId: string;
}

export interface EmpAppraisalImprovement {
  empComProImprovementId: string;
  comProMapId: string;
  competencyId: string;
  proficiencyId: string;
  status: string;
  isApproved: boolean;
  modifiedBy: string;
}

export interface ApprovedQuartersByManager {
  reviewPeriodId: string;
  acceptanceOfAppraisal: string;
}

export interface EmpAppraisalDetail {
  assignedTo: unknown;
  appraiser: string;
  lastName: string;
  firstName: string;
  empAppraisalRequestId: string;
  employeeId: string;
  appraisalCycles: string;
  appraisalCycleId: string;
  cycleStartDate: string;
  cycleEndDate: string;
  appraisalStatusStage: number;
  appraisalStatusName: string;
  gradeName: string;
  gradeId: string;
  desigGradeMapId: string;
  designation: string;
  manager: string;
  improvements: EmpAppraisalImprovement[];
  approvedQuarters: ApprovedQuartersByManager[];
  stage: number;
  isAcceptDisabled: boolean;
  displayName: string;
  managerId: string;
}

export interface IOverallRatingsData {
  employeeId: string;
  employeeName: string;
  ratings: number;
  ratingsGivenOn: string;
  reviewPeriodId: string;
  quarterName: string;
  isEmployee: boolean;
  isReportingManager: boolean;
  isSharedManager: boolean;
}

export interface ITransformedOverallRatings {
    reviewPeriodId: string;
    quarterName: string;
    employeeName: string;
    reportingManager: string;
    sharedManagers: {
      name: string;
      rating: number | null;
    }[];
    overallEmpRating: number | null;
    overallReportingManagerRating: number | null;
}

export interface ISharePerformanceData {
  appraisalId: string;
  reviewPeriodId: string;
  employeeName: string;
  reportingManagerName: string;
  comments: string;
  portalUrl: string;
  reviewers: {
    reviewerId: string;
    reviewerName: string;
    email: string;
  }[];
  createdBy?: string;
  createdIp?: string;
  modifiedBy?: string;
  modifiedIp?: string;
}

interface EmpData {
  employeeId: string;
  displayName: string;
}

export interface ISharedPerformanceReview {
  sharedReviewId: string;
  appraisalId: string;
  invitedManager: EmpData;
  appraisalEmployee: EmpData;
  invitedByManager: EmpData;
  periodId: string;
  periodName: string;
  comments: string;
  sharedDate: string;
  submittedDate: string | null;
  isSubmitted: boolean;
  isCancelled: boolean;
  reasonForCancellation: string | null;
  canceledDate: string | null;
}

type appraisalRatings = "5" | "4" | "3" | "2" | "1";

export interface IComAppraiserReviewData {
  mgrCompetencyCommentId: string;
  appraiserComments: string;
  appraiserRating: appraisalRatings;
  appraiserId: string;
  appraiserName: string;
}

export interface ICompetencyData {
  competencyId?: string;
  proficiencyId?: string;
  reviewPeriodId?: string;
  empAppObjMappingId?: string;
  empComProImprovementId?: string;
  empCompetencyCommentId?: string;
  mgrCompetencyCommentId?: string;
  empAppraisalObjectiveId?: string;
  rating?: appraisalRatings;
  comments?: string;
  appraiserComments?: string;
  appraiserRating?: appraisalRatings;
  appraiserReviews?:IComAppraiserReviewData[]
  modifiedBy?: string;
}

export interface ICompetencyResponseData {
  competencyRatingId?: string;
  reviewPeriodId?: string;
  empComProImprovementId?: string;
  empCompetencyCommentId?: string;
  mgrCompetencyCommentId?: string;
  empAppraisalObjectiveId?: string;
  rating?: appraisalRatings;
  comment?: string;
  appraiserComments?: string;
  appraiserRating?: appraisalRatings;
  appraiserReviews?:IComAppraiserReviewData[]
  creationBy?: string;
  modifiedBy?: string;
}

interface IBaseQuarterlyData {
  comments?: string;
  rating?: appraisalRatings;
  reviewPeriodId?: string;
  appraiserComments?: string;
  appraiserRating?: string;
}

export interface IObjectiveQuarterlyData extends IBaseQuarterlyData {
  achievementDate: string | null;
  howDidYouAchieve: string;
  whatWentWell: string;
  whatCouldHaveGoneBetter: string;
  empObjectivesCommentId?: string;
  mgrObjectivesCommentId: string;
  appraiserReviews?: {
    appraiserComments: string;
    appraiserRating: appraisalRatings;
    appraiserId: string;
    appraiserName: string;
  }[];
}

export interface ICompetencyQuarterlyData extends IBaseQuarterlyData {
  empCompetencyCommentId?: string;
  mgrCompetencyCommentId: string;
  appraiserReviews?: {
    appraiserComments: string;
    appraiserRating: appraisalRatings;
    appraiserId: string;
    appraiserName: string;
  }[];
}

export type EmpAppraisalDetailsArray = EmpAppraisalDetail[];

export interface AppraisalComment {
  commentId: string;
  appraisalId: string;
  comment: string;
  createdBy: string;
  createdByName?: string;
  createdDate: Date;
  isEdited?: boolean;
  commentedByName?: string;
}

export interface ReviewPeriod {
  reviewPeriodId: string;
  periodName: string;
  startDate: string;
  endDate: string;
}

export interface CompetencyCategoryType {
  competencyCategoryId: string;
  competencyId: string;
  categoryId: number;
  categoryName: string;
  categoryDescription: string;
  competencyType: string;
  competencyDescription: string;
}
