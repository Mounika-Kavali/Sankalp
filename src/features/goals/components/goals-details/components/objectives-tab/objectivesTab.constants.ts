export const OBJECTIVE_FIELDS = {
  OBJECTIVE_NAME: 'objectiveName',
  PLAN_OF_ACTION: 'planOfAction',
  PREREQUISITES: 'prerequisites',
  SUCCESS_CRITERIA: 'successCriteria',
  TARGET_COMPLETION_DATE: "targetCompletionDate"
} as const;

export const OBJECTIVE_LABELS = {
  OBJECTIVE_NAME: 'Give a Title',
  PLAN_OF_ACTION: 'Plan of Action',
  PREREQUISITES: 'Prerequisites',
  SUCCESS_CRITERIA: 'Success Criteria',
  TARGET_COMPLETION_DATE: "Target Completion Date"
} as const;

export const OBJECTIVE_PLACEHOLDERS = {
  OBJECTIVE_NAME: 'Enter your title here',
  PLAN_OF_ACTION: 'Give a brief explanation about your plan',
  PREREQUISITES: 'List any prerequisites or dependencies for this goal',
  SUCCESS_CRITERIA: 'Define measurable outcomes that demonstrate successful completion of this goal, e.g., "Achieve [goal] with 100% scope completion and minimal revisions (<5%)".'
} as const;

export const OBJ_TEXTS = {
  TITLE: 'Set Goals',
  DESCRIPTION_TEXT: 'Please feel free to get in touch anytime. Here you can give your valuable knowledge and skills, and willing to hear some interesting abilities.',
  NO_GOALS_TEXT: 'No goals added yet. Click "Add New" to create your first goal.'
};

export const TOAST_MESSAGES = {
  confirmDelete: 'Are you sure you want to delete this goal? This action cannot be undone.'
};

export const DEFAULT_OBJ_FORM_VALUES = {
  achievementDate: '' as string | null,
  howDidYouAchieve: '',
  whatWentWell: '',
  whatCouldHaveGoneBetter: '',
  comments: '',
  rating: undefined as string | undefined,
  appraiserComments: '',
  appraiserRating: undefined as string | undefined,
  empObjectivesCommentId: '',
  mgrObjectivesCommentId: ''
};
