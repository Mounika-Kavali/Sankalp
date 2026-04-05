/**
 * ZUSTAND CUSTOM HOOKS
 * ─────────────────────────────────────────────────────────────────────────────
 * CONCEPT COVERED: Typed hooks — Zustand equivalent of useAppSelector / useAppDispatch
 *
 * RTK pattern:
 *   const data = useAppSelector(selectUserData);
 *   const dispatch = useAppDispatch();
 *   dispatch(fetchUserDetailsAction(id));
 *
 * Zustand pattern:
 *   const data = useUserDetailsStore(userDetailsSelectors.data);
 *   const fetchUserDetails = useUserDetailsStore(s => s.fetchUserDetails);
 *   fetchUserDetails(id);
 *
 * These hooks add:
 *  - shallow equality (prevents re-render when object reference changes but values are same)
 *  - a single import point for all stores
 *  - named action hooks for clean component code
 */

import { useShallow } from 'zustand/react/shallow';
import { useAuthStore, authSelectors } from '../stores/authStore';
import { useUserDetailsStore, userDetailsSelectors } from '../stores/userDetailsStore';
import { useAppraisalStore, appraisalSelectors } from '../stores/appraisalStore';
import { useEmployeeDetailsStore, employeeDetailsSelectors } from '../stores/employeeDetailsStore';
import { useEmployeePerformanceStore, employeePerformanceSelectors } from '../stores/employeePerformanceStore';
import { useReportsStore, reportsSelectors } from '../stores/reportsStore';
import { useCompetencyStore, competencySelectors } from '../stores/competencyStore';
import { useObjectivesStore, objectivesSelectors } from '../stores/objectivesStore';
import { useEventStore, eventSelectors } from '../stores/eventStore';
import { useToasterStore, toasterSelectors } from '../stores/toasterStore';

// ─── Auth Hooks ───────────────────────────────────────────────────────────────
export const useAuthState = () => useAuthStore(
  useShallow((s) => ({
    loading: authSelectors.loading(s),
    tokenData: authSelectors.tokenData(s),
    error: authSelectors.error(s),
    isAuthenticated: authSelectors.isAuthenticated(s)
  }))
);

export const useAuthActions = () => useAuthStore(
  useShallow((s) => ({
    generateToken: s.generateToken,
    logout: s.logout,
    clearError: s.clearError
  }))
);

// ─── User Details Hooks ───────────────────────────────────────────────────────
export const useUserDetailsState = () => useUserDetailsStore(
  useShallow((s) => ({
    loading: userDetailsSelectors.loading(s),
    error: userDetailsSelectors.error(s),
    data: userDetailsSelectors.data(s),
    employeeId: userDetailsSelectors.employeeId(s),
    roleMenus: userDetailsSelectors.roleMenus(s),
    roleType: userDetailsSelectors.roleType(s),
    fullName: userDetailsSelectors.fullName(s)
  }))
);

export const useUserDetailsActions = () => useUserDetailsStore(
  useShallow((s) => ({
    fetchUserDetails: s.fetchUserDetails,
    clearUserDetails: s.clearUserDetails
  }))
);

// ─── Appraisal Hooks ──────────────────────────────────────────────────────────
export const useAppraisalState = () => useAppraisalStore(
  useShallow((s) => ({
    loading: appraisalSelectors.loading(s),
    error: appraisalSelectors.error(s),
    allAppraisalRequests: appraisalSelectors.allAppraisalRequests(s),
    selectedAppraisalData: appraisalSelectors.selectedAppraisalData(s),
    reviewPeriods: appraisalSelectors.reviewPeriods(s),
    overallRatingsData: appraisalSelectors.overallRatingsData(s),
    appraisalComments: appraisalSelectors.appraisalComments(s),
    quartersApprovedByManager: appraisalSelectors.quartersApprovedByManager(s),
    activeAppraisals: appraisalSelectors.activeAppraisals(s),
    isCompetencyUpdated: appraisalSelectors.isCompetencyUpdated(s)
  }))
);

export const useAppraisalActions = () => useAppraisalStore(
  useShallow((s) => ({
    fetchAllAppraisals: s.fetchAllAppraisals,
    createAppraisal: s.createAppraisal,
    fetchAppraisalDetails: s.fetchAppraisalDetails,
    fetchAppraisalComments: s.fetchAppraisalComments,
    addAppraisalComment: s.addAppraisalComment,
    fetchReviewPeriods: s.fetchReviewPeriods,
    fetchOverallPerformanceRatings: s.fetchOverallPerformanceRatings,
    clearSelectedAppraisalDetail: s.clearSelectedAppraisalDetail,
    setCompetencyUpdateStatus: s.setCompetencyUpdateStatus,
    resetCompetencyUpdateStatus: s.resetCompetencyUpdateStatus
  }))
);

export const useSharedReviewActions = () => useAppraisalStore(
  useShallow((s) => ({
    createSharedReview: s.createSharedReview,
    fetchAllReviewersByEmpId: s.fetchAllReviewersByEmpId,
    submitSharedReview: s.submitSharedReview,
    fetchReviewInvites: s.fetchReviewInvites,
    fetchReviewersByAppraisalId: s.fetchReviewersByAppraisalId,
    cancelSharedReview: s.cancelSharedReview
  }))
);

// ─── Employee Details Hooks ───────────────────────────────────────────────────
export const useEmployeeDetailsState = () => useEmployeeDetailsStore(
  useShallow((s) => ({
    loading: employeeDetailsSelectors.loading(s),
    error: employeeDetailsSelectors.error(s),
    data: employeeDetailsSelectors.data(s),
    allEmployees: employeeDetailsSelectors.allEmployees(s),
    empRelatedData: employeeDetailsSelectors.empRelatedData(s),
    departmentsList: employeeDetailsSelectors.departmentsList(s),
    designationGrades: employeeDetailsSelectors.designationGrades(s),
    roleTypesList: employeeDetailsSelectors.roleTypesList(s)
  }))
);

export const useEmployeeDetailsActions = () => useEmployeeDetailsStore(
  useShallow((s) => ({
    fetchAllEmpDetails: s.fetchAllEmpDetails,
    fetchEmpDetailsById: s.fetchEmpDetailsById,
    fetchEmpsRelatedData: s.fetchEmpsRelatedData,
    editEmpDetails: s.editEmpDetails
  }))
);

// ─── Employee Performance Hooks ───────────────────────────────────────────────
export const useEmployeePerformanceState = () => useEmployeePerformanceStore(
  useShallow((s) => ({
    employees: employeePerformanceSelectors.employees(s),
    loading: employeePerformanceSelectors.loading(s),
    error: employeePerformanceSelectors.error(s)
  }))
);

export const useEmployeePerformanceActions = () => useEmployeePerformanceStore((s) => s
  .fetchEmployeePerformanceOverview);

// ─── Reports Hooks ────────────────────────────────────────────────────────────
export const useReportsState = () => useReportsStore(
  useShallow((s) => ({
    loading: reportsSelectors.loading(s),
    error: reportsSelectors.error(s),
    reports: reportsSelectors.reports(s),
    menuItems: reportsSelectors.menuItems(s)
  }))
);

export const useReportsActions = () => useReportsStore(
  useShallow((s) => ({
    fetchReports: s.fetchReports,
    fetchReportMenuItems: s.fetchReportMenuItems
  }))
);

// ─── Competency Hooks ─────────────────────────────────────────────────────────
export const useCompetencyState = () => useCompetencyStore(
  useShallow((s) => ({
    loading: competencySelectors.loading(s),
    error: competencySelectors.error(s),
    data: competencySelectors.data(s),
    selectedCompetency: competencySelectors.selectedCompetency(s),
    categories: competencySelectors.categories(s),
    categoriesLoading: competencySelectors.categoriesLoading(s)
  }))
);

export const useCompetencyActions = () => useCompetencyStore(
  useShallow((s) => ({
    fetchAllCompetencyRelatedData: s.fetchAllCompetencyRelatedData,
    fetchCompetencyPerformanceEvaluation: s.fetchCompetencyPerformanceEvaluation,
    createCompetencyPerformance: s.createCompetencyPerformance,
    updateCompetencyPerformance: s.updateCompetencyPerformance,
    createCompetencyPerformanceReview: s.createCompetencyPerformanceReview,
    updateCompetencyPerformanceReview: s.updateCompetencyPerformanceReview,
    fetchCompetencyCategories: s.fetchCompetencyCategories
  }))
);

// ─── Objectives Hooks ─────────────────────────────────────────────────────────
export const useObjectivesState = () => useObjectivesStore(
  useShallow((s) => ({
    loading: objectivesSelectors.loading(s),
    error: objectivesSelectors.error(s),
    data: objectivesSelectors.data(s),
    selectedObjData: objectivesSelectors.selectedObjData(s)
  }))
);

export const useObjectivesActions = () => useObjectivesStore(
  useShallow((s) => ({
    fetchObjectives: s.fetchObjectives,
    fetchObjectivePerformanceEvaluation: s.fetchObjectivePerformanceEvaluation,
    createObjectivePerformance: s.createObjectivePerformance,
    updateObjectivePerformance: s.updateObjectivePerformance,
    createObjectivePerformanceReview: s.createObjectivePerformanceReview,
    updateObjectivePerformanceReview: s.updateObjectivePerformanceReview
  }))
);

// ─── Event Hooks ──────────────────────────────────────────────────────────────
export const useEventState = () => useEventStore(
  useShallow((s) => ({
    loading: eventSelectors.loading(s),
    error: eventSelectors.error(s),
    eventRelatedData: eventSelectors.eventRelatedData(s),
    employeeEvents: eventSelectors.employeeEvents(s),
    oneOnOneEvents: eventSelectors.oneOnOneEvents(s),
    oneOnOneEventQA: eventSelectors.oneOnOneEventQA(s)
  }))
);

export const useEventActions = () => useEventStore(
  useShallow((s) => ({
    fetchEventRelatedData: s.fetchEventRelatedData,
    fetchEmployeeOneOnOneEvents: s.fetchEmployeeOneOnOneEvents,
    createOneOnOneEvent: s.createOneOnOneEvent,
    updateOneOnOneEvent: s.updateOneOnOneEvent,
    fetchOneOnOneEventQA: s.fetchOneOnOneEventQA,
    updateOneOnOneEventQA: s.updateOneOnOneEventQA
  }))
);

// ─── Toaster Hook ─────────────────────────────────────────────────────────────
export const useToaster = () => useToasterStore(
  useShallow((s) => ({
    isVisible: toasterSelectors.isVisible(s),
    message: toasterSelectors.message(s),
    type: toasterSelectors.type(s),
    showToast: s.showToast,
    hideToast: s.hideToast
  }))
);
