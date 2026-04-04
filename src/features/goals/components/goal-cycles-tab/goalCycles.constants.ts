export const SELF_GOALS_LIST_FIELDS = {
  CYCLE_NAME: "cycleName",
  STATUS: "status",
  APPRAISER: "appraiser",
  DETAIL: "description"
};

export const SELF_GOALS_LIST_LABELS = {
  CYCLE_NAME: "Cycle Name",
  STATUS: "Status",
  APPRAISER: "Appraiser",
  DETAIL: "Details"
};

export const GOAL_CYCLES_TABLE_HEADERS = [
  {
    id: 1,
    label: SELF_GOALS_LIST_LABELS.CYCLE_NAME,
    value: SELF_GOALS_LIST_FIELDS.CYCLE_NAME,
    width: "25%"
  },
  {
    id: 2,
    label: SELF_GOALS_LIST_LABELS.STATUS,
    value: SELF_GOALS_LIST_FIELDS.STATUS,
    width: "25%"
  },
  {
    id: 3,
    label: SELF_GOALS_LIST_LABELS.APPRAISER,
    value: SELF_GOALS_LIST_FIELDS.APPRAISER,
    width: "25%"
  },
  {
    id: 4,
    label: SELF_GOALS_LIST_LABELS.DETAIL,
    value: SELF_GOALS_LIST_FIELDS.DETAIL,
    width: "25%"
  }
];

export const TIMELINE_TYPE_LABELS = {
  reporting_manager: "Reporting Manager Changed",
  designation: "Designation Changed",
  grade: "Grade Changed"
};

export const TIMELINE_TYPE_COLORS = {
  reporting_manager: "#3b82f6", // Blue
  grade: "#10b981", // Green
  designation: "#8b5cf6", // Purple
  default: "#6b7280" // Gray
};

export const NO_HISTORY_MESSAGE_SUFFIX = "history available.";
export const DURATION_PARTS = {
  year: "year",
  years: "years",
  month: "month",
  months: "months",
  day: "day",
  days: "days",
  zeroDays: "0 days"
};
export const PRESENT_LABEL = "Present";
export const INITIAL_LABEL = "Initial";
export const TRANSITION_ARROW = "->";
