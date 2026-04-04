import { OVERALL_RATINGS_LABELS, SHARED_PERFORMANCE_REVIEW_FIELDS, SHARED_PERFORMANCE_REVIEW_LABELS } from "@/constants/modules/pms.constants";

export const SHARED_PERFORMANCE_TABLE_HEADERS = [
  {
    id: 1,
    label: SHARED_PERFORMANCE_REVIEW_LABELS.SHARED_DATE,
    value: SHARED_PERFORMANCE_REVIEW_FIELDS.SHARED_DATE,
    width: "20%"
  },
  {
    id: 2,
    label: SHARED_PERFORMANCE_REVIEW_LABELS.REVIEWER_NAME,
    value: SHARED_PERFORMANCE_REVIEW_FIELDS.REVIEWER_NAME,
    width: "25%"
  },
  {
    id: 3,
    label: SHARED_PERFORMANCE_REVIEW_LABELS.QUARTER,
    value: SHARED_PERFORMANCE_REVIEW_FIELDS.QUARTER,
    width: "20%"
  },
  {
    id: 4,
    label: SHARED_PERFORMANCE_REVIEW_LABELS.REVIEW_STATUS,
    value: SHARED_PERFORMANCE_REVIEW_FIELDS.REVIEW_STATUS,
    width: "25%"
  }
];

export const SHARED_PERFORMANCE_DETAILS_TITLE = 'Shared Employee Performance Details With:';
export const SHARED_PERFORMANCE_MODAL_TITLE = 'Employee Performance Reviewers';
export const NO_COMMENTS_TEXT = 'No comments found.';

export const OVERALL_RATINGS_TABLE_HEADERS = [
  {
    id: 1,
    label: OVERALL_RATINGS_LABELS.QUARTER_NAME,
    width: "10%"
  },
  {
    id: 2,
    label: OVERALL_RATINGS_LABELS.EMPLOYEE_NAME,
    width: "15%"
  },
  {
    id: 3,
    label: OVERALL_RATINGS_LABELS.OVERALL_EMP_RATINGS,
    width: "10%"
  },
  {
    id: 4,
    label: OVERALL_RATINGS_LABELS.REPORTING_MANAGER,
    width: "15%"
  },
  {
    id: 5,
    label: OVERALL_RATINGS_LABELS.OVERALL_REPORTING_MANAGER_RATINGS,
    width: "10%"
  },
  {
    id: 6,
    label: OVERALL_RATINGS_LABELS.SHARED_MANAGERS,
    width: "15%"
  },
  {
    id: 7,
    label: OVERALL_RATINGS_LABELS.OVERALL_SHARED_MANAGER_RATINGS,
    width: "10%"
  }
];

export const SUMMARY_TAB_SECTIONS = [
  {
    title: "Objectives:",
    description:
    `The objectives created by default as per your grade track the progress 
     and feedback, both in a qualitative (using detailed updates and review comments) and 
     a quantifiable manner (ratings for each objective). The weightage assigned to each
     objective is devised as per the expectations from your role.Success criteria and 
     weightage is defined for each objective. The ratings across objectives determine 
     your final score for a performance review cycle. Future Career Growth and Self-Goals
     are the optional objectives to capture the additional learnings or initiatives taken 
     by you to enhance your skills and performance.
    `
  },
  {
    title: "Competencies:",
    description:
      `There are a standard set of competencies defined. At the end of the review period,
       you will be asked to scale yourself on each competency to the best of your ability.
       Your reporting manager will also provide inputs on the same. This section provides 
       an understanding of your overall skill maturity and is for the purpose of a summary view,
       not to be used for determining your final score for a performance review cycle.
      `
  }
];

export const COMMENTS_HISTORY_TITLE = "Internal Comments History";
export const OVERALL_PERFORMANCE_RATING_TITLE = "Overall Performance Ratings";
