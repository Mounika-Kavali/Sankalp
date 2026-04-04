import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store/rootReducer';
import type { RoleMenu } from './userDetailsTypes';

const selectUserDetailsState = (state: RootState) => state.userDetails;

export const selectUserDetailsLoading = createSelector(
  selectUserDetailsState,
  (s) => s.loading
);

export const selectUserDetailsError = createSelector(
  selectUserDetailsState,
  (s) => s.error
);

export const selectUserData = createSelector(
  selectUserDetailsState,
  (s) => s.data
);

export const selectEmployeeId = createSelector(
  selectUserData,
  (user) => user?.employeeId ?? null
);

export const selectUserRoleMenus = createSelector(
  selectUserData,
  (user) => user?.roleMenus ?? []
);

export const selectUserRoleType = createSelector(
  selectUserData,
  (user) => user?.roleType ?? null
);

export const selectUserFullName = createSelector(
  selectUserData,
  (user) => (user ? `${user.firstName} ${user.lastName}` : '')
);

/** Derived: check if user can view a specific menu by name */
export const selectCanViewMenu = (menuName: string) => createSelector(
  selectUserRoleMenus,
  (menus) => menus.find((m: RoleMenu) => m.menuName === menuName)?.canView ?? false
);
