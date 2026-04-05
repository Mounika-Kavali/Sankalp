/* eslint-disable no-param-reassign */
/**
 * USER DETAILS STORE — Zustand
 * ─────────────────────────────────────────────────────────────────────────────
 * RTK equivalent → src/slices/userDetails/
 *
 * CONCEPTS COVERED IN THIS FILE:
 *  1. Slice pattern with async actions
 *  2. Derived/computed selectors (replaces createSelector)
 *  3. Shallow equality for object subscriptions (prevents extra re-renders)
 *  4. Reset action pattern
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import axios from 'axios';
import httpService from '@/services/httpService';
import { ERROR_MESSAGES } from '@/constants/messages';
import type { LoadingState } from '../types/shared.types';
import logger from '../middleware/logger.middleware';

// ─── Types (mirrors userDetailsTypes.ts) ─────────────────────────────────────
export interface RoleMenu {
  roleId: string;
  menuId: string;
  menuName?: string;
  canView: boolean;
  canAdd: boolean;
  canEdit: boolean;
  canDelete: boolean;
}

export interface CompetencyProficiencyMap {
  comProMapId: string;
  competencyName: string;
  competencyId: string;
  proficiencyName: string;
  proficiencyId: string;
}

export interface UserDetails {
  employeeId: string;
  salutation: string;
  firstName: string;
  lastName: string;
  department: string;
  employeeTypeId: string;
  grade: string;
  designationName: string;
  designationId: string;
  desgCode: string;
  email: string;
  departmentId: string | null;
  departmentName?: string | null;
  isHeadOfDept: boolean | null;
  manager: string | null;
  managerId: string | null;
  roleId: string;
  roleType: string;
  roleMenus: RoleMenu[];
  competencyDetails: CompetencyProficiencyMap[];
}

// ─── State + Actions ──────────────────────────────────────────────────────────
interface UserDetailsState {
  loading: LoadingState;
  data: UserDetails | null;
  error: string | null;
}

interface UserDetailsActions {
  fetchUserDetails: (_employeeId: string) => Promise<void>;
  clearUserDetails: () => void;
}

export type UserDetailsStore = UserDetailsState & UserDetailsActions;

const initialState: UserDetailsState = {
  loading: 'idle',
  data: null,
  error: null
};

export const useUserDetailsStore = create<UserDetailsStore>()(
  devtools(
    logger(
      immer((set) => ({
        ...initialState,

        fetchUserDetails: async (employeeId: string) => {
          set((s) => { s.loading = 'pending'; s.error = null; });
          try {
            const response = await httpService.get(`/user-details/${employeeId}`);
            set((s) => { s.loading = 'succeeded'; s.data = response.data.data; });
          } catch (err) {
            const errorMsg = axios.isAxiosError(err) && err.response?.data?.message
              ? err.response.data.message
              : ERROR_MESSAGES.FETCH('user details');
            set((s) => { s.loading = 'failed'; s.error = errorMsg; });
          }
        },

        clearUserDetails: () => set(() => ({ ...initialState }))
      })),
      'UserDetailsStore'
    ),
    { name: 'HRMS/UserDetailsStore' }
  )
);

// ─── Selectors ────────────────────────────────────────────────────────────────
// CONCEPT: Derived selectors — equivalent to createSelector chains in RTK
// These are plain functions, not hooks. Pass them to useUserDetailsStore(selector).
export const userDetailsSelectors = {
  loading: (s: UserDetailsStore) => s.loading,
  error: (s: UserDetailsStore) => s.error,
  data: (s: UserDetailsStore) => s.data,
  employeeId: (s: UserDetailsStore) => s.data?.employeeId ?? null,
  roleMenus: (s: UserDetailsStore) => s.data?.roleMenus ?? [],
  roleType: (s: UserDetailsStore) => s.data?.roleType ?? null,
  fullName: (s: UserDetailsStore) => (s.data ? `${s.data.firstName} ${s.data.lastName}` : ''),
  // Parameterized selector — equivalent to RTK's selectCanViewMenu factory
  canViewMenu: (menuName: string) => (s: UserDetailsStore) => s.data?.roleMenus
    .find((m) => m.menuName === menuName)?.canView ?? false
};
