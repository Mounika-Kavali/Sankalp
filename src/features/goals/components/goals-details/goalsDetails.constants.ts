export const STAGES = [
  { id: 1, name: "Employee Self-Assessment & Goal setting" },
  { id: 2, name: "Manager Review" },
  { id: 3, name: "Employee Review of Manager's Feedback" },
  { id: 4, name: "Employee Accept Goals" },
  { id: 5, name: "Employee Self-Rating" },
  { id: 6, name: "Manager Rating" }
] as const;

export const TRANSITION_TEMPLATES: Record<number,
{ submit?: string; approve?: string; reject?: string }> = {
  1: { submit: 'stage1_submitted' },
  2: { approve: 'stage2_approved', reject: 'stage2_rejected' },
  3: { approve: 'stage3_accepted', reject: 'stage2_rejected' },
  4: { submit: 'stage4_accepted' },
  5: { submit: 'stage5_submitted' },
  6: { approve: 'stage6_completed' }
};

export const GOALS_TOAST_MESSAGES = {
  EMPTY_PROFICIENCIES: "Please save all competency proficiencies before submitting.",
  EMPTY_OBJECTIVES: "Please add goals before submitting.",
  EMPTY_PROFICIENCIES_AND_OBJECTIVES: "Competency Proficiencies and Goals cannot be empty while submitting.",
  REVIEW_PENDING: (count: number) => `There are ${count} pending reviews. You cannot submit until all reviews are submitted.`
};

export const ACCORDION_CONSTANTS = {
  CURRENT_QUARTER_BADGE: 'Current',
  APPROVED_QUARTER_BADGE: 'Reviewed',
  PENDING_QUARTER_TOOLTIP: 'This quarter is pending.',
  PENDING_QUARTER_STATUS: 'Pending'
};

export const DIALOG_CONSTANTS = {
  RATING_FIELD_LABEL: 'Overall Performance Rating',
  COMMENT_FIELD_LABEL: 'Comment',
  RATING_FIELD_PLACEHOLDER: 'Select Overall Rating',
  COMMENT_FIELD_PLACEHOLDER: 'Enter your comment here...'
};

export const TEXTS = {
  COMPETENCY: "competency",
  GOAL: "goal",
  EVALUATION_PERFORMANCE_TITLE: "Performance Evaluation (This has to be filled for every Quarter)",
  SELECT_RATING_LABEL: "Select Rating",
  REVIEWED_BY_LABEL: "Performance Reviewed By:",
  SHARE_MODAL_TITLE: "Share Performance for Review",
  SHARING_BUTTON_LABEL: "Sharing...",
  SHARE_BUTTON_LABEL: "Share For Review",
  NO_EMPLOYEE_FOUND: "No employees found",
  ALREADY_SHARED_WITH_LABEL: "Already shared with",
  START_TYPING_SEARCH: "Start typing to search employees",
  SHARE_SEARCH_PLACEHOLDER: "Search employees by name, email, or employee number...",
  COMMENT_PLACEHOLDER: "Eg:Seeking additional input on project contributions..."
} as const;
