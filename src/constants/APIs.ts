export const baseURL = import.meta.env.VITE_API_BASE_URL;

// ADMIN ENDPOINTS
export const utilAPI = `${baseURL}/admin/util`;
export const employeeDetailsAPI = `${baseURL}/admin/employees`;
export const menuItems = `${baseURL}/admin/menus/menu-items`;
export const employeePerformanceOverviewAPI = `${baseURL}/admin/employees/preformanceOverview`;
// ADMIN-UTIL ENDPOINTS
export const downloadExcelAPI = `${utilAPI}/downloadExcel`;
export const uploadedExcelValidationAPI = `${utilAPI}/excelValidation`;

// EMPLOYEE ENDPOINTS
export const ticketDetailsAPI = `${baseURL}/employee/tickets`;
export const empDetailsAPI = `${baseURL}/employee/details`;

// APPRAISAL ENDPOINTS
export const empAppraisalAPI = `${baseURL}/employee/appraisal`;
export const appraisalSubmissionAPI = `${baseURL}/appraisalSubmission`;
export const appraisalCommentsAPI = `${baseURL}/appraisalComments`;
export const appraisalQuarterApprovalAPI = `${baseURL}/appraisalQuarterApproval`;
export const sharedAppraisalAPI = `${empAppraisalAPI}/share`;

// OBJECTIVES ENDPOINTS
export const appraisalObjectivesAPI = `${baseURL}/appraisalObjectives`;
export const appraisalObjGoalAPI = `${baseURL}/appraisalObjective`;

// APPRAISAL PERFORMANCE EVALUTAION ENDPOINTS
export const objPerformanceEvaluationAPI = `${baseURL}/objectivePerformance`;
export const comPerformanceEvaluationAPI = `${baseURL}/competencyPerformance`;
export const objPerformanceEvalReviewAPI = `${baseURL}/objectivePerformanceReview`;
export const comPerformanceEvalReviewAPI = `${baseURL}/competencyPerformanceReview`;
export const competencyCategoriesAPI = `${baseURL}/competency`;

// ONE ON ONE
export const eventsAPI = `${baseURL}/events`;
export const oneOnOnesAPI = `${eventsAPI}/oneOnOne`;

// GUIDE VIDEOS
export const guideVideosAPI = `${baseURL}/guide/videos`;
