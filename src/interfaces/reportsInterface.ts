export interface ReportDetails {
    empAppraisalRequestId: string;
    employeeId: string;
    name: string;
    cycleName: string;
    cycleId: string;
    isCycleActive: boolean;
    status: string;
    stage: number;
    description: string;
    appraiser: string;
    objectiveId: string;
    objectiveName: string;
    targetCompletionDate: string;
    isSubmitted: boolean;
    appraisalId: string;
    empComProImprovementId: string;
    competencyType: string;
    isApproved: boolean;
    createdAt: string;
    empAppObjMappingId: string,
    employeeRating: number | null;
    managerRating: number | null;
    comments: string | null;
    [key: string]: string | undefined | boolean | number | null;
}
