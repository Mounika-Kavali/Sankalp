/**
 * ZUSTAND STORE — Barrel Export
 * ─────────────────────────────────────────────────────────────────────────────
 * Single import point for all Zustand stores, selectors, and hooks.
 * Mirrors the pattern of src/slices/[slice]/index.ts in RTK.
 */

// ── Stores ────────────────────────────────────────────────────────────────────
export { useAuthStore, authSelectors } from './stores/authStore';
export { useUserDetailsStore, userDetailsSelectors } from './stores/userDetailsStore';
export { useAppraisalStore, appraisalSelectors } from './stores/appraisalStore';
export { useEmployeeDetailsStore, employeeDetailsSelectors } from './stores/employeeDetailsStore';
export { useEmployeePerformanceStore, employeePerformanceSelectors } from './stores/employeePerformanceStore';
export { useReportsStore, reportsSelectors } from './stores/reportsStore';
export { useCompetencyStore, competencySelectors } from './stores/competencyStore';
export { useObjectivesStore, objectivesSelectors } from './stores/objectivesStore';
export { useEventStore, eventSelectors } from './stores/eventStore';
export { useToasterStore, toasterSelectors, initToasterSubscription } from './stores/toasterStore';

// ── Typed Hooks (recommended usage) ──────────────────────────────────────────
export {
  useAuthState, useAuthActions,
  useUserDetailsState, useUserDetailsActions,
  useAppraisalState, useAppraisalActions, useSharedReviewActions,
  useEmployeeDetailsState, useEmployeeDetailsActions,
  useEmployeePerformanceState, useEmployeePerformanceActions,
  useReportsState, useReportsActions,
  useCompetencyState, useCompetencyActions,
  useObjectivesState, useObjectivesActions,
  useEventState, useEventActions,
  useToaster
} from './hooks/useZustandStores';

// ── Middleware ────────────────────────────────────────────────────────────────
export { default as logger } from './middleware/logger.middleware';

// ── Shared Types ──────────────────────────────────────────────────────────────
export type { LoadingState, AsyncSlice } from './types/shared.types';
