import { SHARED_PERFORMANCE_REVIEW_FIELDS, SHARED_PERFORMANCE_REVIEW_LABELS } from "@/constants/modules/pms.constants";

export const SHARED_REVIEWS_TABS = {
  INVITES: "Performance Review Invites",
  REVIEWERS: "Performance Reviewers"
};

export const REVIEWERS_TABLE_HEADERS = [
  {
    id: 1,
    label: SHARED_PERFORMANCE_REVIEW_LABELS.SHARED_DATE,
    value: SHARED_PERFORMANCE_REVIEW_FIELDS.SHARED_DATE,
    width: "15%"
  },
  {
    id: 2,
    label: SHARED_PERFORMANCE_REVIEW_LABELS.SHARED_TO,
    value: SHARED_PERFORMANCE_REVIEW_FIELDS.REVIEWER_NAME,
    width: "20%"
  },
  {
    id: 3,
    label: SHARED_PERFORMANCE_REVIEW_LABELS.REVIEWEE_NAME,
    value: SHARED_PERFORMANCE_REVIEW_FIELDS.REVIEWEE_NAME,
    width: "20%"
  },
  {
    id: 4,
    label: SHARED_PERFORMANCE_REVIEW_LABELS.QUARTER,
    value: SHARED_PERFORMANCE_REVIEW_FIELDS.QUARTER,
    width: "10%"
  },
  {
    id: 5,
    label: SHARED_PERFORMANCE_REVIEW_LABELS.REVIEW_STATUS,
    value: SHARED_PERFORMANCE_REVIEW_FIELDS.REVIEW_STATUS,
    width: "25%"
  },
  {
    id: 6,
    label: SHARED_PERFORMANCE_REVIEW_LABELS.ACTION,
    value: "",
    width: "10%"
  }
];

export const TOAST_MESSAGES = {
  ALREADY_SUBMITTED_ERROR: "Reviewer has already been submitted and cannot be cancelled.",
  ALREADY_CANCELLED_ERROR: "Reviewer was already cancelled."
};

export const INVITES_TABLE_HEADERS = [
  {
    id: 1,
    label: SHARED_PERFORMANCE_REVIEW_LABELS.SHARED_DATE,
    value: SHARED_PERFORMANCE_REVIEW_FIELDS.SHARED_DATE,
    width: "15%"
  },
  {
    id: 2,
    label: SHARED_PERFORMANCE_REVIEW_LABELS.SHARED_BY,
    value: SHARED_PERFORMANCE_REVIEW_FIELDS.SHARED_BY,
    width: "20%"
  },
  {
    id: 3,
    label: SHARED_PERFORMANCE_REVIEW_LABELS.REVIEWEE_NAME,
    value: SHARED_PERFORMANCE_REVIEW_FIELDS.REVIEWEE_NAME,
    width: "20%"
  },
  {
    id: 4,
    label: SHARED_PERFORMANCE_REVIEW_LABELS.QUARTER,
    value: SHARED_PERFORMANCE_REVIEW_FIELDS.QUARTER,
    width: "15%"
  },
  {
    id: 5,
    label: SHARED_PERFORMANCE_REVIEW_LABELS.REVIEW_STATUS,
    value: SHARED_PERFORMANCE_REVIEW_FIELDS.REVIEW_STATUS,
    width: "25%"
  },
  {
    id: 6,
    label: SHARED_PERFORMANCE_REVIEW_LABELS.ACTION,
    value: '',
    width: "10%"
  }
];

export const INVITES_TOAST_MESSAGES = {
  REVIEW_CANCELLED_ERROR: "Shared performance review was cancelled. You cannot navigate.",
  REVIEW_SUBMITTED_ERROR: "Shared performance review was already submitted. You cannot navigate."
};
