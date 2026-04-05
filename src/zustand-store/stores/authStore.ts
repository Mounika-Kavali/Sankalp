/**
 * AUTH STORE — Zustand
 * ─────────────────────────────────────────────────────────────────────────────
 * RTK equivalent → src/slices/auth/
 *
 * CONCEPTS COVERED IN THIS FILE:
 *  1. create()          — basic store creation
 *  2. devtools()        — Redux DevTools integration (same UX as RTK)
 *  3. persist()         — localStorage persistence (replaces browserStorage utils)
 *  4. Async actions     — replaces createAsyncThunk
 *  5. Slice pattern     — same shape as RTK slice (state + actions together)
 *  6. immer middleware  — immutable updates with mutable syntax
 */

import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { JWTPayload, decodeJwt } from 'jose';
import axios from 'axios';
import httpService from '@/services/httpService';
import {
  setCookie, setItemInStorage, clearStorage, removeAllCookies
} from '@/utils/browserStorage';
import * as CONSTANTS from '@/constants/key-names';
import { ERROR_MESSAGES } from '@/constants/messages';
import type { LoadingState } from '../types/shared.types';
import logger from '../middleware/logger.middleware';

// ─── State Shape ──────────────────────────────────────────────────────────────
export interface AuthStoreState {
  loading: LoadingState;
  tokenData: JWTPayload | null;
  error: string | null;
}

// ─── Actions Shape ────────────────────────────────────────────────────────────
export interface AuthStoreActions {
  generateToken: (_msIdToken: string) => Promise<JWTPayload | null>;
  logout: () => void;
  clearError: () => void;
}

export type AuthStore = AuthStoreState & AuthStoreActions;

// ─── Initial State ────────────────────────────────────────────────────────────
const initialState: AuthStoreState = {
  loading: 'idle',
  tokenData: null,
  error: null
};

// ─── Store Creation ───────────────────────────────────────────────────────────
/**
 * Middleware stack (innermost → outermost):
 *   immer    → mutable state syntax (like RTK's Immer under the hood)
 *   logger   → custom dev logger (mirrors reduxLogger.ts)
 *   devtools → Redux DevTools support
 *   persist  → localStorage persistence
 */
/* eslint-disable no-param-reassign */
export const useAuthStore = create<AuthStore>()(
  devtools(
    persist(
      logger(
        immer((set) => ({
          ...initialState,

          // CONCEPT: Async action — replaces createAsyncThunk
          // No pending/fulfilled/rejected lifecycle — managed manually.
          generateToken: async (msIdToken: string) => {
            set((s) => { s.loading = 'pending'; s.error = null; });

            try {
              const response = await httpService.post('/generate-token', { token: msIdToken });
              const { newToken } = response.data.data;
              const decodedToken = decodeJwt(newToken);

              setItemInStorage(CONSTANTS.JWT_TOKEN, newToken);
              setCookie(CONSTANTS.JWT_TOKEN, newToken, 1);

              set((s) => {
                s.loading = 'succeeded';
                s.tokenData = decodedToken;
                s.error = null;
              });

              return decodedToken;
            } catch (err) {
              const errorMsg = axios.isAxiosError(err) && err.response?.data?.message
                ? err.response.data.message
                : ERROR_MESSAGES.FETCH('token');

              set((s) => {
                s.loading = 'failed';
                s.tokenData = null;
                s.error = errorMsg;
              });

              return null;
            }
          },

          // CONCEPT: Sync action — replaces logout reducer in authSlice
          logout: () => {
            clearStorage();
            removeAllCookies();
            set(() => ({ ...initialState }));
          },

          clearError: () => {
            set((s) => { s.error = null; });
          }
        })),
        'AuthStore'
      ),
      {
        name: 'hrms-auth',
        partialize: (s) => ({ tokenData: s.tokenData })
      }
    ),
    { name: 'HRMS/AuthStore' }
  )
);
/* eslint-enable no-param-reassign */

// ─── Selectors ────────────────────────────────────────────────────────────────
// CONCEPT: Selectors in Zustand
// RTK uses createSelector (reselect) for memoization.
// Zustand uses useStore(selector) — the selector IS the subscription.
// Components only re-render when the selected slice changes.
//
// Usage: const tokenData = useAuthStore(authSelectors.tokenData);
export const authSelectors = {
  loading: (s: AuthStore) => s.loading,
  tokenData: (s: AuthStore) => s.tokenData,
  error: (s: AuthStore) => s.error,
  isAuthenticated: (s: AuthStore) => s.tokenData !== null,
  employeeId: (s: AuthStore) => ((s.tokenData as Record<string, unknown>)
    ?.employeeId as string | null) ?? null
};
