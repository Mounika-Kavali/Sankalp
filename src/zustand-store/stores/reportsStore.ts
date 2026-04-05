/* eslint-disable no-param-reassign */
/**
 * REPORTS STORE — Zustand
 * ─────────────────────────────────────────────────────────────────────────────
 * RTK equivalent → src/slices/reports/
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import axios from 'axios';
import type { ReportDetails } from '@/interfaces/reportsInterface';
import httpService from '@/services/httpService';
import { baseURL, menuItems } from '@/constants/APIs';
import { ERROR_MESSAGES } from '@/constants/messages';
import type { LoadingState } from '../types/shared.types';
import logger from '../middleware/logger.middleware';

export interface MenuItem {
  menuId: string;
  menuName: string;
  menuPath: string;
}

interface ReportsState {
  loading: LoadingState;
  reports: ReportDetails[] | null;
  menuItems: MenuItem[];
  error: string | null;
}

interface ReportsActions {
  fetchReports: (_url: string, _params: string) => Promise<void>;
  fetchReportMenuItems: (_roleId: string) => Promise<void>;
}

export type ReportsStore = ReportsState & ReportsActions;

const getErrorMessage = (err: unknown, defaultMessage: string): string => {
  if (axios.isAxiosError(err) && err.response?.data?.message) {
    return err.response.data.message;
  }
  return (err as Error).message ?? defaultMessage;
};

export const useReportsStore = create<ReportsStore>()(
  devtools(
    logger(
      immer((set) => ({
        loading: 'idle' as LoadingState,
        reports: null,
        menuItems: [],
        error: null,

        fetchReports: async (url, params) => {
          set((s) => { s.loading = 'pending'; s.error = null; });
          try {
            const response = await httpService.get(`${baseURL}/${url}?${params}`);
            set((s) => { s.loading = 'succeeded'; s.reports = response.data.data; });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.FETCH('reports'));
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        fetchReportMenuItems: async (roleId) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.get(
              `${menuItems}?parentName=Report&roleId=${roleId}`
            );
            set((s) => {
              s.loading = 'succeeded';
              s.menuItems = response.data.data ?? response.data ?? [];
            });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.FETCH('report menu items'));
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        }
      })),
      'ReportsStore'
    ),
    { name: 'HRMS/ReportsStore' }
  )
);

export const reportsSelectors = {
  loading: (s: ReportsStore) => s.loading,
  error: (s: ReportsStore) => s.error,
  reports: (s: ReportsStore) => s.reports,
  menuItems: (s: ReportsStore) => s.menuItems
};
