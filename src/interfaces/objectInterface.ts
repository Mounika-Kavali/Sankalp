export interface IAppraiserReviewData {
  mgrObjectivesCommentId: string;
  appraiserComments: string;
  appraiserRating: "5" | "4" | "3" | "2" | "1";
  appraiserId: string;
  appraiserName: string;
  // isReportingMgr: boolean;
}

export interface IObjectiveData {
  objectiveId?: string;
  objectiveName?: string;
  objectiveDescription?: string;
  appraisalId?: string;
  successCriteria?: string;
  planOfAction?: string;
  prerequisites?: string;
  targetCompletionDate?: string;
  reviewPeriodId?: string;
  achievementDate?: string;
  empAppObjMappingId?: string;
  empAppraisalObjectiveId?: string;
  empObjectivesCommentId?: string;
  mgrObjectivesCommentId?: string;
  howDidYouAchieve?: string;
  whatWentWell?: string;
  whatCouldHaveGoneBetter?: string;
  comments?: string;
  rating?: "5" | "4" | "3" | "2" | "1";
  appraiserReviews?:IAppraiserReviewData[]
  modifiedBy?: string;
  isDefault?:boolean;
  isEmpSubmittedQuarter?: boolean;
  isMgrReviewedQuarter?: boolean;
}

export interface INewObjectiveData {
    objectivePerformanceId?: string;
    reviewPeriodId?: string;
    employeeObjectiveDetailId?: string;
    achievementDate?: string;
    comment?: string;
    rating?: string;
    howDidYouAchieve?: string;
    whatWentWell?: string;
    whatCouldHaveGoneBetter?: string;
    creationBy?: string;
    creationIp?: string;
    creationDatetime?: string;
    updationBy?: string;
    updationIp?: string;
    updationDatetime?: string;
  }

export interface ICreateObjectiveData
  extends Omit<INewObjectiveData, "updationDatetime" | "updationBy" | "updationIp"> {
  empAppraisalObjectiveId?: string;
  objectivePerformanceReviewId?: string;
  appraiserReviews?: IAppraiserReviewData[];
}

export interface IUpdateObjectiveData
  extends Omit<INewObjectiveData, "creationDatetime" | "creationBy" | "creationIp"> {
  empAppraisalObjectiveId?: string;
  empObjectivesCommentId?: string;
  objectivePerformanceReviewId?: string;
  appraiserReviews?: IAppraiserReviewData[];
}
