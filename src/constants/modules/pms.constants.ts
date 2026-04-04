export const SELF_APPRAISAL_LIST_FIELDS = {
  CYCLE_NAME: 'cycleName',
  STATUS: 'status',
  APPRAISER: 'appraiser',
  DETAIL: 'description'
}as const;

export const SELF_APPRAISAL_LIST_LABELS = {
  CYCLE_NAME: 'Goal Cycle',
  STATUS: 'Status',
  APPRAISER: 'Manager',
  DETAIL: 'Detail',
  ACTION: 'Action'
}as const;

export const SHARED_PERFORMANCE_REVIEW_LABELS = {
  SHARED_DATE: 'Shared On',
  SHARED_BY: 'Shared By',
  SHARED_TO: 'Shared To',
  REVIEWER_NAME: 'Reviewer Name',
  REVIEWEE_NAME: 'Reviewee Name',
  QUARTER: 'Quarter',
  REVIEW_STATUS: 'Review Status',
  ACTION: 'Action'
}as const;

export const SHARED_PERFORMANCE_REVIEW_FIELDS = {
  SHARED_DATE: 'sharedDate',
  SHARED_BY: 'sharedBy',
  REVIEWER_NAME: 'reviewerName',
  REVIEWEE_NAME: 'revieweeName',
  QUARTER: 'periodName',
  REVIEW_STATUS: 'reviewStatus',
  SHARED_REVIEW_ID: 'sharedReviewId'
}as const;

export const PERFORMANCE_EVALUATION_LABELS = {
  ACHIEVEMENT_DATE: "Achievement Date",
  HOW_DID_YOU_ACHIEVE: "How did you achieve the objective? What did you do in the project?",
  WHAT_WENT_WELL: "What went well?",
  WHAT_COULD_HAVE_GONE_BETTER: "What could have gone better?",
  RATING: "Appraisee Rating",
  COMMENTS: "Appraisee Comments",
  APPRAISER_RATING: "Appraiser Rating",
  APPRAISER_COMMENTS: "Appraiser Comments",
  NOT_APPLICABLE_TEXT: "Not Applicable",
  DEFAULT_APPRAISEE_COMMENT: "This goal was deferred this quarter and will be prioritized next."
}as const;

export const PERFORMANCE_EVALUATION_FIELDS = {
  ACHIEVEMENT_DATE: "achievementDate",
  HOW_DID_YOU_ACHIEVE: "howDidYouAchieve",
  WHAT_WENT_WELL: "whatWentWell",
  WHAT_COULD_HAVE_GONE_BETTER: "whatCouldHaveGoneBetter",
  RATING: "rating",
  COMMENTS: "comments",
  APPRAISER_RATING: "appraiserRating",
  APPRAISER_COMMENTS: "appraiserComments",
  APPRAISER_NAME: "appraiserName"
}as const;

export const PERFORMANCE_EVAL_PLACEHOLDERS = {
  HOW_DID_YOU_ACHIEVE: "Describe the progress you have made and the key actions or strategies you used to achieve this goal.",
  WHAT_WENT_WELL: "Highlight the key successes, strengths, or positive outcomes during this performance period.",
  WHAT_COULD_HAVE_GONE_BETTER: "Reflect on areas of improvement, challenges faced, or opportunities for growth.",
  COMMENTS: "Add relevant insights or reflections on your performance.",
  APPRAISER_COMMENTS: "Provide constructive feedback, observations, or recommendations based on the employee's performance."
} as const;

export const OVERALL_RATINGS_LABELS = {
  QUARTER_NAME: "Quarter",
  EMPLOYEE_NAME: "Employee",
  REPORTING_MANAGER: "Reporting Manager",
  SHARED_MANAGERS: "Shared Managers",
  OVERALL_EMP_RATINGS: "Overall Employee Ratings",
  OVERALL_REPORTING_MANAGER_RATINGS: "Overall Reporting Manager Ratings",
  OVERALL_SHARED_MANAGER_RATINGS: "Overall Shared manager Ratings"
};
