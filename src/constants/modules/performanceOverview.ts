export const PERFORMANCE_OVERVIEW_STRINGS = {
  PAGE_TITLE: 'Performance Overview',
  TAB_EMPLOYEE_VIEW: 'View By Employee',
  TAB_MANAGER_VIEW: 'View By Manager',
  BUTTON_EXPAND_ALL: 'Expand All',
  BUTTON_COLLAPSE_ALL: 'Collapse All',
  LOADING_MESSAGE: 'Loading employee performance data...',
  ERROR_PREFIX: 'Error:',
  APPRAISAL_ID_NOT_AVAILABLE: 'Appraisal ID is not available for this employee.',
  NO_RECORDS_DEFAULT: 'No employee performance records found for your direct reports.',
  NO_RECORDS_FILTERED: 'No employees match your current filters, search criteria, or sort order.',
  MANAGER_FILTER_ALL: 'all',
  SORT_NAME_ASC: 'name-asc',
  SORT_NAME_DESC: 'name-desc',
  SORT_EMPLOYEE_ID_ASC: 'employeeId-asc',
  SORT_EMPLOYEE_ID_DESC: 'employeeId-desc',
  SORT_CYCLE_ASC: 'cycle-asc',
  SORT_CYCLE_DESC: 'cycle-desc',
  APPRAISAL_CYCLE_NA: 'n/a',
  EMPLOYEE_GOAL_FORM_PATH_PREFIX: '/goal/employee_goal_form/',
  MANAGER_ID_LOCAL_STORAGE_KEY: 'manager ID from local storage',
  EMPLOYEE_ID: 'employeeId',
  SEARCH_BAR_PLACEHOLDER: 'Search...',
  SEARCH_BAR_DEFAULT_WIDTH: 325,
  SEARCH_BAR_DEFAULT_VARIANT: 'standard' as 'outlined' | 'filled' | 'standard',
  SEARCH_BAR_DEFAULT_VALUE: ''
};

export const APPRAISAL_CYCLE_REGEX = {
  QUARTER_PATTERN: /(\d{4})\s*Q(\d)/i,
  YEAR_PATTERN: /(\d{4})/
};

export const STATUS_TYPES = {
  PENDING: 'pending',
  FAILED: 'failed'
};

export const EMPLOYEE_PERFORMANCE_ACTION_TYPES = {
  FETCH_PERFORMANCE_OVERVIEW_REQUEST: 'employeePerformance/fetchPerformanceOverviewRequest',
  FETCH_PERFORMANCE_OVERVIEW_SUCCESS: 'employeePerformance/fetchPerformanceOverviewSuccess',
  FETCH_PERFORMANCE_OVERVIEW_FAILURE: 'employeePerformance/fetchPerformanceOverviewFailure'
};

export const EMPLOYEE_PERFORMANCE_KEYS = {
  EMPLOYEES: 'employees',
  LOADING: 'loading',
  ERROR: 'error'
};

export const FILTER_SORT_CONSTANTS = {
  APPRAISAL_CYCLE_NA: 'n/a',
  MANAGER_FILTER_ALL: 'All Managers',
  SORT_NAME_ASC: 'Name (A-Z)',
  SORT_NAME_DESC: 'Name (Z-A)',
  SORT_EMPLOYEE_ID_ASC: 'Employee ID (Asc)',
  SORT_EMPLOYEE_ID_DESC: 'Employee ID (Desc)',
  SORT_CYCLE_ASC: 'Appraisal Cycle (Oldest First)',
  SORT_CYCLE_DESC: 'Appraisal Cycle (Newest First)',
  NO_RECORDS_FILTERED: 'No records match your current filters.',
  NO_RECORDS_DEFAULT: 'No employee performance records available.'
};
export const ERROR_MESSAGES = {
  EMPLOYEE_ID_REQUIRED: "Employee ID is required for performance overview.",
  API_INVALID_RESPONSE: "API returned non-success status or invalid data format.",
  UNEXPECTED_FETCH_ERROR: "An unexpected error occurred while fetching employee performance overview."
};
export const EMPLOYEE_CARD_MESSAGES = {
  ID_LABEL: 'ID:',
  CYCLE_LABEL: 'Cycle:',
  VIEW_APPRAISAL_BUTTON_TEXT: 'View Appraisal Form',
  NO_APPRAISAL_TOOLTIP: 'No goals request initiated for this employee.',
  DEFAULT_EMPLOYEE_NAME: 'N/A',
  DEFAULT_EMPLOYEE_ID: 'N/A',
  DEFAULT_APPRAISAL_CYCLE: 'N/A'
};

export const EMPLOYEE_NAME_TRUNCATE_LENGTH = 10;

export const PERFORMANCE_HEADER_UI_LABELS = {
  ALL_MANAGERS_VALUE: "all",
  ALL_MANAGERS_LABEL: "All Managers",
  FILTER_BY_MANAGER_LABEL: "Filter by Manager",
  SEARCH_EMPLOYEES_LABEL: "Search Employees",
  SORT_BY_LABEL: "Sort By",
  HIDE_CHART_BUTTON: "Hide Chart",
  SHOW_CHART_BUTTON: "Show Chart",
  DOWNLOAD_BUTTON_LABEL: 'Download Data'
};
export const EMPLOYEE_HEADER_UI_LABELS = {
  ALL_MANAGERS_VALUE: "all",
  ALL_MANAGERS_LABEL: "All Managers",
  FILTER_BY_MANAGER_LABEL: "Filter by Manager",
  SEARCH_EMPLOYEES_LABEL: "Search Employees",
  SORT_BY_LABEL: "Sort By",
  HIDE_CHART_BUTTON: "Hide Chart",
  SHOW_CHART_BUTTON: "Show Chart"
};

export const EMPLOYEE_CARD_TEXT_CONSTANTS = {
  DEFAULT_EMPLOYEE_NAME: 'N/A',
  DEFAULT_EMPLOYEE_ID: 'N/A',
  DEFAULT_APPRAISAL_CYCLE: 'N/A',
  NAME_TRUNCATE_LENGTH: 20,
  ID_LABEL: 'ID:',
  CYCLE_LABEL: 'Cycle:',
  NO_APPRAISAL_TOOLTIP_TEXT: 'No goals available for this employee.',
  VIEW_APPRAISAL_BUTTON_LABEL: 'View Goal'
};
export const PERFORMANCE_OVERVIEW_UI_STRINGS = {
  PAGE_TITLE: 'Performance Overview',
  TAB_EMPLOYEE_VIEW: 'Employee View',
  TAB_MANAGER_VIEW: 'Manager View',
  LOADING_MESSAGE: 'Loading performance data...',
  ERROR_PREFIX: 'Error fetching data:',
  APPRAISAL_ID_NOT_AVAILABLE: 'Appraisal ID not available.',
  EMPLOYEE_GOAL_FORM_PATH_PREFIX: '/goal/employee_goal_form/', // Assuming this is the base path
  LOADING_EMPLOYEE_KANBAN_BOARD: 'Loading Employee Kanban Board...', // Added this
  LOADING_MANAGER_PERFORMANCE_VIEW: 'Loading Manager Performance View...',
  DOWNLOAD_DIALOG_TITLE: 'Download Employee Data',
  DOWNLOAD_DIALOG_MESSAGE: 'Do you want to download the data with current filters applied, or all available employee data?',
  DOWNLOAD_DIALOG_ALL_DATA_BUTTON: 'Download All Data',
  DOWNLOAD_DIALOG_FILTERED_DATA_BUTTON: 'Download Filtered Data',
  NO_EMPLOYEES_FOUND: 'No Employee Found'
};

export const STATUS_UI_TYPES = {
  PENDING: 'pending',
  SUCCESS: 'success',
  FAILED: 'failed'
};
export const PERFORMANCE_OVERVIEW_CONSTANTS = {
  UNASSIGNED_MANAGER_ID: 'unassigned',
  UNASSIGNED_MANAGER_NAME: 'Unassigned Manager',
  NO_EMPLOYEES_MESSAGE: 'No employees',
  NO_MANAGERS_OR_EMPLOYEES_FOUND: 'No managers or employees found to display in this view.',
  COLLAPSE_ARIA_LABEL: 'Collapse',
  EXPAND_ARIA_LABEL: 'Expand'
};
export const PERFORMANCE_HEADER_NEW_UI_LABELS = {
  FILTER_BY_MANAGER_LABEL: 'Filter by Manager',
  ALL_MANAGERS_VALUE: 'all',
  ALL_MANAGERS_LABEL: 'All Managers',
  SEARCH_EMPLOYEES_LABEL: 'Search Employees',
  SORT_BY_LABEL: 'Sort By',
  HIDE_CHART_BUTTON: 'Hide Chart',
  SHOW_CHART_BUTTON: 'Show Chart',
  DOWNLOAD_BUTTON_LABEL: 'Download Data'
};
