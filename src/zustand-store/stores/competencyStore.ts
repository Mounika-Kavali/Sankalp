/* eslint-disable no-param-reassign */
/**
 * COMPETENCY STORE — Zustand
 * ─────────────────────────────────────────────────────────────────────────────
 * RTK equivalent → src/slices/competency/
 *
 * CONCEPTS COVERED IN THIS FILE:
 *  1. Complex nested object state (selectedCompetencyData as a map)
 *  2. AppThunk wrapper pattern replaced by plain async functions
 *  3. Multiple loading states (main + categoriesLoading)
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import axios from 'axios';
import type {
  CompetencyCategoryType,
  ComProMapType,
  ICompetencyData,
  ICompetencyResponseData
} from '@/interfaces/pms';
import httpService from '@/services/httpService';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/constants/messages';
import { ToasterReduxType } from '@/constants/enum';
import {
  comPerformanceEvaluationAPI,
  comPerformanceEvalReviewAPI,
  competencyCategoriesAPI
} from '@/constants/APIs';
import type { LoadingState } from '../types/shared.types';
import { useToasterStore } from './toasterStore';
import logger from '../middleware/logger.middleware';

interface CompetencyState {
  loading: LoadingState;
  data: ComProMapType[];
  selectedCompetencyData: Record<string, unknown>;
  competencyCategories: CompetencyCategoryType[];
  comProDetails: ICompetencyData[];
  categoriesLoading: LoadingState;
  categoriesError: string | null;
  error: string | null;
}

interface CompetencyActions {
  fetchAllCompetencyRelatedData: (
    _empAppraisalId: string,
    _params?: { employeeId: string; reviewPeriodId: string },
  ) => Promise<void>;
  fetchCompetencyPerformanceEvaluation: (
    _empComProImprovementId: string,
    _empQuarterId: string,
  ) => Promise<void>;
  createCompetencyPerformance: (
    _payload: Record<string, unknown>,
  ) => Promise<ICompetencyData | null>;
  updateCompetencyPerformance: (
    _empCompetencyCommentId: string,
    _payload: Record<string, unknown>,
  ) => Promise<ICompetencyData | null>;
  createCompetencyPerformanceReview: (
    _payload: Record<string, unknown>,
  ) => Promise<ICompetencyResponseData | null>;
  updateCompetencyPerformanceReview: (
    _mgrCompetencyCommentId: string,
    _payload: Record<string, unknown>,
  ) => Promise<ICompetencyData | null>;
  fetchCompetencyCategories: (_competencyId: string) => Promise<void>;
}

export type CompetencyStore = CompetencyState & CompetencyActions;

const getErrorMessage = (err: unknown, defaultMessage: string): string => {
  if (axios.isAxiosError(err) && err.response?.data?.message) {
    return err.response.data.message;
  }
  return defaultMessage;
};

const toast = (message: string, type: ToasterReduxType) => useToasterStore
  .getState().showToast(message, type);

export const useCompetencyStore = create<CompetencyStore>()(
  devtools(
    logger(
      immer((set) => ({
        loading: 'idle' as LoadingState,
        data: [],
        selectedCompetencyData: {},
        competencyCategories: [],
        comProDetails: [],
        categoriesLoading: 'idle' as LoadingState,
        categoriesError: null,
        error: null,

        fetchAllCompetencyRelatedData: async (empAppraisalId, params) => {
          set((s) => { s.loading = 'pending'; s.error = null; });
          try {
            let url = `/competencyRelatedData/${empAppraisalId}`;
            if (params?.employeeId && params?.reviewPeriodId) {
              url += `?${new URLSearchParams(params).toString()}`;
            }
            const response = await httpService.get(url);
            set((s) => { s.loading = 'succeeded'; s.data = response?.data?.data ?? []; });
          } catch (err) {
            const msg = getErrorMessage(err, 'Error while fetching competency data');
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        fetchCompetencyPerformanceEvaluation: async (empComProImprovementId, empQuarterId) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.get(
              `${comPerformanceEvaluationAPI}/${empComProImprovementId}/${empQuarterId}`
            );
            set((s) => {
              s.loading = 'succeeded';
              s.selectedCompetencyData = response.data.data;
            });
          } catch (err) {
            const msg = getErrorMessage(
              err,
              ERROR_MESSAGES.FETCH('competency performance evaluation')
            );
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        createCompetencyPerformance: async (payload) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.post(comPerformanceEvaluationAPI, payload);
            if (response?.data?.success === false) {
              const msg = ERROR_MESSAGES.CREATE('Competency performance details');
              toast(msg, ToasterReduxType.ERROR);
              set((s) => { s.loading = 'failed'; s.error = msg; });
              return null;
            }
            toast(
              SUCCESS_MESSAGES.CREATE('Competency performance details'),
              ToasterReduxType.SUCCESS
            );
            const result = response?.data?.data?.newCompetencyAppraisalDetails || {};
            set((s) => { s.loading = 'succeeded'; s.comProDetails.push(result); });
            return result;
          } catch (err) {
            const msg = getErrorMessage(
              err,
              ERROR_MESSAGES.CREATE('Competency performance details')
            );
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
            return null;
          }
        },

        updateCompetencyPerformance: async (empCompetencyCommentId, payload) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.post(
              `${comPerformanceEvaluationAPI}/${empCompetencyCommentId}`,
              payload
            );
            if (response?.data?.success === false) {
              const msg = ERROR_MESSAGES.UPDATE('Competency performance details');
              toast(msg, ToasterReduxType.ERROR);
              set((s) => { s.loading = 'failed'; s.error = msg; });
              return null;
            }
            toast(
              SUCCESS_MESSAGES.UPDATE('Competency performance details'),
              ToasterReduxType.SUCCESS
            );
            set((s) => { s.loading = 'succeeded'; });
            return response?.data?.data;
          } catch (err) {
            const msg = getErrorMessage(
              err,
              ERROR_MESSAGES.UPDATE('Competency performance details')
            );
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
            return null;
          }
        },

        createCompetencyPerformanceReview: async (payload) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.post(comPerformanceEvalReviewAPI, payload);
            if (response?.data?.success === false) {
              const msg = ERROR_MESSAGES.CREATE('competency performance review');
              toast(msg, ToasterReduxType.ERROR);
              set((s) => { s.loading = 'failed'; s.error = msg; });
              return null;
            }
            toast(
              SUCCESS_MESSAGES.CREATE('competency performance review'),
              ToasterReduxType.SUCCESS
            );
            set((s) => { s.loading = 'succeeded'; });
            return response.data?.data?.newCompetencyAppraisalReviewDetails || {};
          } catch (err) {
            const msg = getErrorMessage(
              err,
              ERROR_MESSAGES.CREATE('competency performance review')
            );
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
            return null;
          }
        },

        updateCompetencyPerformanceReview: async (mgrCompetencyCommentId, payload) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.post(
              `${comPerformanceEvalReviewAPI}/${mgrCompetencyCommentId}`,
              payload
            );
            if (response?.data?.success === false) {
              const msg = ERROR_MESSAGES.UPDATE('competency performance review');
              toast(msg, ToasterReduxType.ERROR);
              set((s) => { s.loading = 'failed'; s.error = msg; });
              return null;
            }
            toast(
              SUCCESS_MESSAGES.UPDATE('competency performance review'),
              ToasterReduxType.SUCCESS
            );
            set((s) => { s.loading = 'succeeded'; });
            return response.data?.data;
          } catch (err) {
            const msg = getErrorMessage(
              err,
              ERROR_MESSAGES.UPDATE('competency performance review')
            );
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
            return null;
          }
        },

        fetchCompetencyCategories: async (competencyId) => {
          set((s) => { s.categoriesLoading = 'pending'; s.categoriesError = null; });
          try {
            const response = await httpService.get(
              `${competencyCategoriesAPI}/${competencyId}/categories`
            );
            set((s) => {
              s.categoriesLoading = 'succeeded';
              s.competencyCategories = response?.data?.data ?? [];
            });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.FETCH('competency categories'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.categoriesLoading = 'failed'; s.categoriesError = msg; });
          }
        }
      })),
      'CompetencyStore'
    ),
    { name: 'HRMS/CompetencyStore' }
  )
);

export const competencySelectors = {
  loading: (s: CompetencyStore) => s.loading,
  error: (s: CompetencyStore) => s.error,
  data: (s: CompetencyStore) => s.data,
  selectedCompetency: (s: CompetencyStore) => s.selectedCompetencyData,
  categories: (s: CompetencyStore) => s.competencyCategories,
  categoriesLoading: (s: CompetencyStore) => s.categoriesLoading,
  comProDetails: (s: CompetencyStore) => s.comProDetails
};
