/* eslint-disable no-param-reassign */
/**
 * EMPLOYEE PERFORMANCE STORE — Zustand
 * ─────────────────────────────────────────────────────────────────────────────
 * RTK equivalent → src/slices/employeePerformance/
 *
 * CONCEPTS COVERED IN THIS FILE:
 *  1. Data transformation inside the store action
 *  2. Guard clauses (early return with error) — replaces rejectWithValue
 *  3. HTTP status code handling (402 = empty success)
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import type {
  Employee,
  FetchEmployeePerformanceParams
} from '@/interfaces/employeePerformanceInterface';
import httpService from '@/services/httpService';
import { employeePerformanceOverviewAPI } from '@/constants/APIs';
import { ERROR_MESSAGES } from '@/constants/modules/performanceOverview';
import transformEmployeePerformanceRecords
  from '@/utils/dataTransformerUtils/employeeTransformers';
import type { LoadingState } from '../types/shared.types';
import logger from '../middleware/logger.middleware';

interface EmployeePerformanceState {
  employees: Employee[];
  loading: LoadingState;
  error: string | null;
}

interface EmployeePerformanceActions {
  fetchEmployeePerformanceOverview: (
    _params: FetchEmployeePerformanceParams,
  ) => Promise<void>;
}

export type EmployeePerformanceStore = EmployeePerformanceState & EmployeePerformanceActions;

export const useEmployeePerformanceStore = create<EmployeePerformanceStore>()(
  devtools(
    logger(
      immer((set) => ({
        employees: [],
        loading: 'idle' as LoadingState,
        error: null,

        fetchEmployeePerformanceOverview: async (params) => {
          if (!params.employeeId) {
            set((s) => { s.loading = 'failed'; s.error = ERROR_MESSAGES.EMPLOYEE_ID_REQUIRED; });
            return;
          }

          set((s) => { s.loading = 'pending'; s.error = null; });

          try {
            const queryParams = new URLSearchParams({ employeeId: params.employeeId });
            const response = await httpService.get(
              `${employeePerformanceOverviewAPI}?${queryParams}`
            );

            if (response.status === 402) {
              set((s) => { s.loading = 'succeeded'; s.employees = []; });
              return;
            }

            const rawData = response.data;
            if (rawData.status === 'success' && Array.isArray(rawData.data)) {
              set((s) => {
                s.loading = 'succeeded';
                s.employees = transformEmployeePerformanceRecords(rawData.data);
              });
            } else {
              set((s) => { s.loading = 'succeeded'; s.employees = []; });
            }
          } catch (err: unknown) {
            const error = err as {
              response?: {
                status?: number;
                data?: { message?: string };
              };
              message?: string;
            };
            if (error.response?.status === 402) {
              set((s) => { s.loading = 'succeeded'; s.employees = []; });
              return;
            }
            const msg = error.response?.data?.message
              ?? error.message
              ?? ERROR_MESSAGES.UNEXPECTED_FETCH_ERROR;
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        }
      })),
      'EmployeePerformanceStore'
    ),
    { name: 'HRMS/EmployeePerformanceStore' }
  )
);

export const employeePerformanceSelectors = {
  employees: (s: EmployeePerformanceStore) => s.employees,
  loading: (s: EmployeePerformanceStore) => s.loading,
  error: (s: EmployeePerformanceStore) => s.error
};
