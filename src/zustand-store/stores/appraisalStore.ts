/* eslint-disable max-len */
/**
 * APPRAISAL STORE — Zustand
 * ─────────────────────────────────────────────────────────────────────────────
 * RTK equivalent → src/slices/appraisal/ (appraisalSlice + sharedActions)
 *
 * CONCEPTS COVERED IN THIS FILE:
 *  1. Complex nested state management
 *  2. Multiple async actions in one store
 *  3. Combining two RTK slices (appraisal + sharedAppraisal) into one store
 *  4. Optimistic updates
 *  5. Derived selectors with filtering
 *  6. Cross-store communication (calls toasterStore directly)
 *
 * KEY DIFFERENCE FROM RTK:
 *  RTK needed: appraisalSlice + appraisalActions + appraisalReducers +
 *              sharedActions + sharedReducers + appraisalSelectors (7 files)
 *  Zustand needs: 1 file (this file)
 *
 *  The addMatcher pattern (matching pending/fulfilled/rejected across all actions)
 *  is replaced by explicit set() calls inside each async function.
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import axios from 'axios';
import type {
  AppraisalComment,
  EmpAppraisalDetail,
  EmpAppraisalRequest,
  IOverallRatingsData,
  ISharedPerformanceReview,
  ReviewPeriod,
  ISharePerformanceData
} from '@/interfaces/pms';
import httpService from '@/services/httpService';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/constants/messages';
import { ToasterReduxType } from '@/constants/enum';
import { empAppraisalAPI, sharedAppraisalAPI } from '@/constants/APIs';
import type { LoadingState } from '../types/shared.types';
import { useToasterStore } from './toasterStore';
import logger from '../middleware/logger.middleware';

// ─── Types ────────────────────────────────────────────────────────────────────
interface SharedPerformanceData {
  empPerformanceReviewersList: ISharedPerformanceReview[];
  allReviewersList: ISharedPerformanceReview[];
  reviewInvitesList: ISharedPerformanceReview[];
}

interface AppraisalState {
  loading: LoadingState;
  error: string | null;
  empSelectedAppraisalData: EmpAppraisalDetail | null;
  empAllAppraisalRequests: EmpAppraisalRequest[];
  reviewPeriods: ReviewPeriod[];
  overallRatingsData: IOverallRatingsData[];
  quartersApprovedByManager: { reviewPeriodId: string; acceptanceOfAppraisal: string }[];
  appraisalComments: AppraisalComment[];
  sharedPerformanceData: SharedPerformanceData;
  // appraisalButton sub-state (merged from appraisalButtonSlice)
  isCompetencyUpdatedForResubmit: boolean;
}

interface SubmitSharedReviewPayload {
  appraisalId?: string;
  sharedReviewId?: string;
  comments: string;
  assignedBy?: string;
  ratings?: number;
  reviewPeriodId: string;
}

interface CancelSharedReviewPayload {
  sharedReviewId: string;
  reasonForCancellation: string;
}

interface AppraisalActions {
  fetchAllAppraisals: (_employeeId?: string) => Promise<void>;
  createAppraisal: (_assignedTo: string) => Promise<void>;
  fetchAppraisalDetails: (_appraisalId: string) => Promise<void>;
  fetchAppraisalComments: (_appraisalId: string) => Promise<void>;
  addAppraisalComment: (_appraisalId: string, _comment: string, _userId: string) => Promise<void>;
  fetchReviewPeriods: (_cycleId: string) => Promise<void>;
  fetchOverallPerformanceRatings: (_appraisalId: string) => Promise<void>;
  clearSelectedAppraisalDetail: () => void;
  createSharedReview: (_payload: ISharePerformanceData) => Promise<void>;
  fetchAllReviewersByEmpId: (_employeeId: string) => Promise<void>;
  submitSharedReview: (_payload: SubmitSharedReviewPayload) => Promise<void>;
  fetchReviewInvites: (_employeeId: string) => Promise<void>;
  fetchReviewersByAppraisalId: (_empAppraisalRequestId: string) => Promise<void>;
  cancelSharedReview: (_payload: CancelSharedReviewPayload) => Promise<void>;
  setCompetencyUpdateStatus: (_value: boolean) => void;
  resetCompetencyUpdateStatus: () => void;
}

export type AppraisalStore = AppraisalState & AppraisalActions;

// ─── Helpers ──────────────────────────────────────────────────────────────────
const getErrorMessage = (err: unknown, defaultMessage: string): string => {
  if (axios.isAxiosError(err) && err.response?.data?.message) {
    return err.response.data.message;
  }
  return defaultMessage;
};

const toast = (message: string, type: ToasterReduxType) => useToasterStore.getState().showToast(message, type);

const initialState: AppraisalState = {
  loading: 'idle',
  error: null,
  empSelectedAppraisalData: null,
  empAllAppraisalRequests: [],
  reviewPeriods: [],
  overallRatingsData: [],
  quartersApprovedByManager: [],
  appraisalComments: [],
  sharedPerformanceData: {
    empPerformanceReviewersList: [],
    allReviewersList: [],
    reviewInvitesList: []
  },
  isCompetencyUpdatedForResubmit: false
};

// ─── Store ────────────────────────────────────────────────────────────────────
/* eslint-disable no-param-reassign */
export const useAppraisalStore = create<AppraisalStore>()(
  devtools(
    logger(
      immer((set, get) => ({
        ...initialState,

        // ── fetchAllAppraisals ───────────────────────────────────────────────
        fetchAllAppraisals: async (employeeId) => {
          set((s) => { s.loading = 'pending'; s.error = null; });
          try {
            const url = employeeId ? `${empAppraisalAPI}/${employeeId}` : empAppraisalAPI;
            const response = await httpService.get(url);
            set((s) => {
              s.loading = 'succeeded';
              s.empAllAppraisalRequests = response.data;
            });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.FETCH('appraisals'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        // ── createAppraisal ──────────────────────────────────────────────────
        createAppraisal: async (assignedTo) => {
          set((s) => { s.loading = 'pending'; });
          try {
            await httpService.post(empAppraisalAPI, { assignedTo });
            toast(SUCCESS_MESSAGES.CREATE('Appraisal'), ToasterReduxType.SUCCESS);
            set((s) => { s.loading = 'succeeded'; });
            await get().fetchAllAppraisals();
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.CREATE('appraisal'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        // ── fetchAppraisalDetails ────────────────────────────────────────────
        fetchAppraisalDetails: async (appraisalId) => {
          set((s) => { s.loading = 'pending'; s.error = null; });
          try {
            const response = await httpService.get(`${empAppraisalAPI}/details/${appraisalId}`);
            set((s) => {
              s.loading = 'succeeded';
              s.empSelectedAppraisalData = response.data;
              s.quartersApprovedByManager = response.data.approvedQuarters ?? [];
            });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.FETCH('appraisal details'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        // ── fetchAppraisalComments ───────────────────────────────────────────
        fetchAppraisalComments: async (appraisalId) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.get(`${empAppraisalAPI}/tracker/history/${appraisalId}`);
            set((s) => {
              s.loading = 'succeeded';
              s.appraisalComments = response.data;
            });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.FETCH('internal comments'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        // ── addAppraisalComment ──────────────────────────────────────────────
        addAppraisalComment: async (appraisalId, comment, userId) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.post(`${empAppraisalAPI}/tracker`, {
              appraisalId, comment, createdBy: userId
            });
            toast(SUCCESS_MESSAGES.CREATE('Comment'), ToasterReduxType.SUCCESS);
            set((s) => {
              s.loading = 'succeeded';
              s.appraisalComments.push(response.data);
            });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.CREATE('comment'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        // ── fetchReviewPeriods ───────────────────────────────────────────────
        fetchReviewPeriods: async (cycleId) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.get(`${empAppraisalAPI}/reviewPeriods/${cycleId}`);
            const formatDate = (d: string) => new Date(d).toLocaleDateString('en-GB');
            set((s) => {
              s.loading = 'succeeded';
              s.reviewPeriods = response.data.map((p: ReviewPeriod) => ({
                ...p,
                startDate: formatDate(p.startDate),
                endDate: formatDate(p.endDate)
              }));
            });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.FETCH('appraisal review periods'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        // ── fetchOverallPerformanceRatings ───────────────────────────────────
        fetchOverallPerformanceRatings: async (appraisalId) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.get(`${empAppraisalAPI}/overallPerformance/${appraisalId}`);
            set((s) => {
              s.loading = 'succeeded';
              s.overallRatingsData = response?.data?.data ?? [];
            });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.FETCH('overall ratings'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        clearSelectedAppraisalDetail: () => set((s) => {
          s.loading = 'idle';
          s.empSelectedAppraisalData = null;
          s.error = null;
        }),

        // ── Shared Review Actions ────────────────────────────────────────────
        createSharedReview: async (payload) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.post(`${sharedAppraisalAPI}/createReviewer`, payload);
            toast(SUCCESS_MESSAGES.CREATE('shared review'), ToasterReduxType.SUCCESS);
            set((s) => {
              s.loading = 'succeeded';
              s.sharedPerformanceData.allReviewersList.push(response.data.data.newSharedReviewRecords);
            });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.CREATE('shared review'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        fetchAllReviewersByEmpId: async (employeeId) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.get(`${sharedAppraisalAPI}/allReviewers/${employeeId}`);
            set((s) => {
              s.loading = 'succeeded';
              s.sharedPerformanceData.allReviewersList = response.data.data ?? [];
            });
          } catch (err) {
            const msg = ERROR_MESSAGES.FETCH('reviewers list');
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        submitSharedReview: async (payload) => {
          set((s) => { s.loading = 'pending'; });
          try {
            await httpService.post(`${sharedAppraisalAPI}/submitReview`, payload);
            toast(SUCCESS_MESSAGES.SUBMIT('shared performance review'), ToasterReduxType.SUCCESS);
            set((s) => { s.loading = 'succeeded'; });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.SUBMIT('shared performance review'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        fetchReviewInvites: async (employeeId) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.get(`${sharedAppraisalAPI}/reviewInvites/${employeeId}`);
            set((s) => {
              s.loading = 'succeeded';
              s.sharedPerformanceData.reviewInvitesList = response.data.data ?? [];
            });
          } catch (err) {
            const msg = ERROR_MESSAGES.FETCH('review invites');
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        fetchReviewersByAppraisalId: async (empAppraisalRequestId) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.get(`${sharedAppraisalAPI}/empReviewers/${empAppraisalRequestId}`);
            set((s) => {
              s.loading = 'succeeded';
              s.sharedPerformanceData.empPerformanceReviewersList = response.data.data ?? [];
            });
          } catch (err) {
            const msg = ERROR_MESSAGES.FETCH('reviewers list');
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        cancelSharedReview: async (payload) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.post(`${sharedAppraisalAPI}/cancelReviewer`, payload);
            toast(SUCCESS_MESSAGES.DELETE('shared review'), ToasterReduxType.SUCCESS);
            set((s) => {
              s.loading = 'succeeded';
              s.sharedPerformanceData.allReviewersList = s.sharedPerformanceData.allReviewersList.filter(
                (r) => r.sharedReviewId !== response.data.data.sharedReviewId
              );
            });
          } catch (err) {
            const msg = ERROR_MESSAGES.DELETE('shared review');
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        // ── appraisalButton actions (merged from appraisalButtonSlice) ───────
        setCompetencyUpdateStatus: (value) => set((s) => { s.isCompetencyUpdatedForResubmit = value; }),

        resetCompetencyUpdateStatus: () => set((s) => { s.isCompetencyUpdatedForResubmit = false; })
      })),
      'AppraisalStore'
    ),
    { name: 'HRMS/AppraisalStore' }
  )
);

// ─── Selectors ────────────────────────────────────────────────────────────────
export const appraisalSelectors = {
  loading: (s: AppraisalStore) => s.loading,
  error: (s: AppraisalStore) => s.error,
  allAppraisalRequests: (s: AppraisalStore) => s.empAllAppraisalRequests,
  selectedAppraisalData: (s: AppraisalStore) => s.empSelectedAppraisalData,
  reviewPeriods: (s: AppraisalStore) => s.reviewPeriods,
  overallRatingsData: (s: AppraisalStore) => s.overallRatingsData,
  appraisalComments: (s: AppraisalStore) => s.appraisalComments,
  quartersApprovedByManager: (s: AppraisalStore) => s.quartersApprovedByManager,
  sharedPerformanceData: (s: AppraisalStore) => s.sharedPerformanceData,
  allReviewersList: (s: AppraisalStore) => s.sharedPerformanceData.allReviewersList,
  reviewInvitesList: (s: AppraisalStore) => s.sharedPerformanceData.reviewInvitesList,
  empPerformanceReviewersList: (s: AppraisalStore) => s.sharedPerformanceData.empPerformanceReviewersList,
  isCompetencyUpdated: (s: AppraisalStore) => s.isCompetencyUpdatedForResubmit,
  // Derived: active appraisals (replaces selectActiveAppraisals createSelector)
  activeAppraisals: (s: AppraisalStore) => s.empAllAppraisalRequests.filter((r) => r.status !== 'Completed')
};
