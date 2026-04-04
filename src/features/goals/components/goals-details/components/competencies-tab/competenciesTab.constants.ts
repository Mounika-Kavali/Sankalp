export const COMPETENCY_MODAL_TEXTS = {
  LOADING_TEXT: "Loading competency details...",
  EMPTY_TITLE: "No Categories Available",
  EMPTY_DESCRIPTION: "There are no detailed categories defined for this competency yet.",
  SECTION_HEADER: "Key Behaviors & Indicators"
};

export const TOAST_MESSAGES = {
  NO_APPRAISAL_ID: "No EmpAppraisalRequestId found.",
  NO_CHANGES_MADE: "No changes were made to proficiencies.",
  NO_DATA_AVAILABLE: "No competencies data available to save."
};

export const COM_PRO_LABELS = {
  VIEW_MORE: "(VIEW MORE)",
  DEFAULT_PROFICIENCY: "Default",
  EXPECTED_PROFICIENCY: "Expected",
  PROFICIENCY_LABEL: "Proficiency",
  DESCRIPTION_LABEL: "Description"
} as const;

export const COMP_TEXTS = {
  TITLE: 'Competency Framework',
  NO_DESCRIPTION_AVAILABLE: 'No description available'
};

export const DEFAULT_COMP_FORM_VALUES = (proId: string | undefined = "") => ({
  comments: "",
  rating: undefined as string | undefined,
  appraiserComments: "",
  appraiserRating: undefined as string | undefined,
  proficiencyId: proId
}) as const;
