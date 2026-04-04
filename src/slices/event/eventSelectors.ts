import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store/rootReducer';
import type { IEmployeeEvent } from '@/interfaces/eventInterface';

const selectEventState = (state: RootState) => state.event;

export const selectEventLoading = createSelector(
  selectEventState,
  (s) => s.loading
);

export const selectEventError = createSelector(
  selectEventState,
  (s) => s.error
);

export const selectEventRelatedData = createSelector(
  selectEventState,
  (s) => s.eventRelatedData
);

export const selectEmployeeEvents = createSelector(
  selectEventState,
  (s) => s.employeeEvents
);

export const selectOneOnOneEventQA = createSelector(
  selectEventState,
  (s) => s.oneOnOneEventQA
);

export const selectEventsData = createSelector(
  selectEventRelatedData,
  (data) => data?.eventsData ?? []
);

/** Derived: upcoming events (startDate >= today) */
export const selectUpcomingEvents = createSelector(
  selectEmployeeEvents,
  (events) => {
    const today = new Date().toISOString().split('T')[0];
    return events.filter((e: IEmployeeEvent) => e.startDate >= today);
  }
);
