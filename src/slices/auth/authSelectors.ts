import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store/rootReducer';

const selectAuthState = (state: RootState) => state.auth;

export const selectAuthLoading = createSelector(
  selectAuthState,
  (s) => s.loading
);

export const selectAuthError = createSelector(
  selectAuthState,
  (s) => s.error
);

export const selectTokenData = createSelector(
  selectAuthState,
  (s) => s.tokenData
);

export const selectIsAuthenticated = createSelector(
  selectTokenData,
  (token) => token !== null
);
