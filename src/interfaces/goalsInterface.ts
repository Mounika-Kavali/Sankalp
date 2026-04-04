export interface DesignationDetails {
  designationId: string;
  designationName: string;
}

export interface GradeDetails {
  gradeId: string;
  gradeType: string;
}

export interface ReportingManagerDetails {
  employeeId: string;
  fullName: string;
}

export type TimelineType = "designation" | "grade" | "reporting_manager"

export interface TimelineEntry {
  type: TimelineType;
  startDate: string;
  endDate: string | null;
  details: DesignationDetails | GradeDetails | ReportingManagerDetails;
}

export type QuarterCompletionFlag = 'isEmpSubmittedQuarter' | 'isMgrReviewedQuarter';
export type QuarterActionType = 'Submission' | 'approval';
