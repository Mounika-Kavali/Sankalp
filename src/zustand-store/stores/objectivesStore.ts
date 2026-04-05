/* eslint-disable no-param-reassign */
/**
 * OBJECTIVE STORE — Zustand
 * ─────────────────────────────────────────────────────────────────────────────
 * RTK equivalent → src/slices/objective/
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import axios from 'axios';
import type {
  ICreateObjectiveData,
  IObjectiveData,
  IUpdateObjectiveData
} from '@/interfaces/objectInterface';
import httpService from '@/services/httpService';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/constants/messages';
import { ToasterReduxType } from '@/constants/enum';
import {
  appraisalObjectivesAPI,
  objPerformanceEvalReviewAPI,
  objPerformanceEvaluationAPI
} from '@/constants/APIs';
import type { LoadingState } from '../types/shared.types';
import { useToasterStore } from './toasterStore';
import logger from '../middleware/logger.middleware';

interface ObjectivesState {
  loading: LoadingState;
  data: IObjectiveData[];
  selectedObjData: Record<string, unknown>;
  error: string | null;
}

interface ObjectivesActions {
  fetchObjectives: (
    _appraisalId: string,
    _params?: { employeeId: string; reviewPeriodId: string },
  ) => Promise<void>;
  fetchObjectivePerformanceEvaluation: (
    _empAppraisalObjectiveId: string,
    _empQuarterId: string,
  ) => Promise<void>;
  createObjectivePerformance: (_payload: ICreateObjectiveData) => Promise<unknown>;
  updateObjectivePerformance: (
    _empObjectivesCommentId: string,
    _payload: IUpdateObjectiveData,
  ) => Promise<unknown>;
  createObjectivePerformanceReview: (
    _payload: ICreateObjectiveData & { currentUserId: string },
  ) => Promise<unknown>;
  updateObjectivePerformanceReview: (
    _mgrObjectivesCommentId: string,
    _payload: IUpdateObjectiveData,
  ) => Promise<unknown>;
}

export type ObjectivesStore = ObjectivesState & ObjectivesActions;

const getErrorMessage = (err: unknown, defaultMessage: string): string => {
  if (axios.isAxiosError(err) && err.response?.data?.message) {
    return err.response.data.message;
  }
  return defaultMessage;
};

const toast = (message: string, type: ToasterReduxType) => useToasterStore
  .getState().showToast(message, type);

export const useObjectivesStore = create<ObjectivesStore>()(
  devtools(
    logger(
      immer((set) => ({
        loading: 'idle' as LoadingState,
        data: [],
        selectedObjData: {},
        error: null,

        fetchObjectives: async (appraisalId, params) => {
          set((s) => { s.loading = 'pending'; s.error = null; });
          try {
            let url = `${appraisalObjectivesAPI}/${appraisalId}`;
            if (params?.employeeId && params?.reviewPeriodId) {
              url += `?${new URLSearchParams(params).toString()}`;
            }
            const response = await httpService.get(url);
            set((s) => {
              s.loading = 'succeeded';
              s.data = response.status === 204 ? [] : response.data?.data || [];
            });
          } catch (err) {
            const msg = getErrorMessage(err, 'Error while fetching goals');
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        fetchObjectivePerformanceEvaluation: async (empAppraisalObjectiveId, empQuarterId) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.get(
              `${objPerformanceEvaluationAPI}/${empAppraisalObjectiveId}/${empQuarterId}`
            );
            set((s) => { s.loading = 'succeeded'; s.selectedObjData = response?.data?.data; });
          } catch (err) {
            const msg = getErrorMessage(
              err,
              ERROR_MESSAGES.FETCH('goal performance evaluation')
            );
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        createObjectivePerformance: async (payload) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.post(objPerformanceEvaluationAPI, payload);
            toast(SUCCESS_MESSAGES.CREATE('Goal performance details'), ToasterReduxType.SUCCESS);
            set((s) => { s.loading = 'succeeded'; });
            return response?.data?.data?.newObjectiveAppraisalDetails ?? {};
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.CREATE('Goal performance details'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
            return null;
          }
        },

        updateObjectivePerformance: async (empObjectivesCommentId, payload) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.post(
              `${objPerformanceEvaluationAPI}/${empObjectivesCommentId}`,
              payload
            );
            toast(SUCCESS_MESSAGES.UPDATE('Goal performance details'), ToasterReduxType.SUCCESS);
            set((s) => { s.loading = 'succeeded'; });
            return response?.data?.data;
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.UPDATE('Goal performance details'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
            return null;
          }
        },

        createObjectivePerformanceReview: async (payload) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.post(objPerformanceEvalReviewAPI, payload);
            toast(SUCCESS_MESSAGES.CREATE('goal performance review'), ToasterReduxType.SUCCESS);
            set((s) => { s.loading = 'succeeded'; });
            return response?.data?.data?.newObjectiveAppraisalReviewDetails ?? {};
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.CREATE('goal performance review'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
            return null;
          }
        },

        updateObjectivePerformanceReview: async (mgrObjectivesCommentId, payload) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.post(
              `${objPerformanceEvalReviewAPI}/${mgrObjectivesCommentId}`,
              payload
            );
            toast(SUCCESS_MESSAGES.UPDATE('goal performance review'), ToasterReduxType.SUCCESS);
            set((s) => { s.loading = 'succeeded'; });
            return response?.data?.data;
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.UPDATE('goal performance review'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
            return null;
          }
        }
      })),
      'ObjectivesStore'
    ),
    { name: 'HRMS/ObjectivesStore' }
  )
);

export const objectivesSelectors = {
  loading: (s: ObjectivesStore) => s.loading,
  error: (s: ObjectivesStore) => s.error,
  data: (s: ObjectivesStore) => s.data,
  selectedObjData: (s: ObjectivesStore) => s.selectedObjData
};
