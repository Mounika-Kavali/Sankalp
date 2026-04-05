/* eslint-disable no-param-reassign */
/**
 * EVENT STORE — Zustand
 * ─────────────────────────────────────────────────────────────────────────────
 * RTK equivalent → src/slices/event/
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import axios from 'axios';
import type {
  IEmpEventQA,
  IEmpEventSchedule,
  IEmployeeEvent,
  IEventData
} from '@/interfaces/eventInterface';
import httpService from '@/services/httpService';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/constants/messages';
import { ToasterReduxType } from '@/constants/enum';
import { eventsAPI, oneOnOnesAPI } from '@/constants/APIs';
import type { LoadingState } from '../types/shared.types';
import { useToasterStore } from './toasterStore';
import logger from '../middleware/logger.middleware';

interface EventState {
  loading: LoadingState;
  error: string | null;
  eventRelatedData: IEventData | null;
  employeeEvents: IEmployeeEvent[];
  oneOnOneEvents: { empEventId: string }[];
  oneOnOneEventQA: IEmpEventQA;
}

interface EventActions {
  fetchEventRelatedData: () => Promise<void>;
  fetchEmployeeOneOnOneEvents: (
    _eventId: string,
    _employeeId: string,
  ) => Promise<void>;
  createOneOnOneEvent: (_payload: IEmpEventSchedule) => Promise<void>;
  updateOneOnOneEvent: (_payload: IEmpEventSchedule) => Promise<void>;
  fetchOneOnOneEventQA: (_empStatusId: string) => Promise<void>;
  updateOneOnOneEventQA: (_payload: IEmpEventQA) => Promise<void>;
}

export type EventStore = EventState & EventActions;

const defaultQA: IEmpEventQA = {
  empEventStatusId: '',
  empFeedback: '',
  mgrFeedback: '',
  responseDetails: [],
  eventDate: '',
  eventStatus: '',
  managerId: '',
  managerName: '',
  employeeName: ''
};

const getErrorMessage = (err: unknown, defaultMessage: string): string => {
  if (axios.isAxiosError(err) && err.response?.data?.message) {
    return err.response.data.message;
  }
  return defaultMessage;
};

const toast = (message: string, type: ToasterReduxType) => useToasterStore
  .getState().showToast(message, type);

export const useEventStore = create<EventStore>()(
  devtools(
    logger(
      immer((set) => ({
        loading: 'idle' as LoadingState,
        error: null,
        eventRelatedData: null,
        employeeEvents: [],
        oneOnOneEvents: [],
        oneOnOneEventQA: defaultQA,

        fetchEventRelatedData: async () => {
          set((s) => { s.loading = 'pending'; s.error = null; });
          try {
            const response = await httpService.get(`${eventsAPI}/eventRelatedData`);
            const { data } = response?.data || {};
            if (data && Array.isArray(data.eventsData)) {
              set((s) => { s.loading = 'succeeded'; s.eventRelatedData = data; });
            } else {
              throw new Error('Invalid response data');
            }
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.FETCH('event-related data'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        fetchEmployeeOneOnOneEvents: async (eventId, employeeId) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.get(
              `${oneOnOnesAPI}/empEvents/${eventId}/${employeeId}`
            );
            set((s) => { s.loading = 'succeeded'; s.employeeEvents = response?.data?.data; });
          } catch (err) {
            const msg = getErrorMessage(
              err,
              ERROR_MESSAGES.FETCH('employee one-on-one events')
            );
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        createOneOnOneEvent: async (payload) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.post(`${oneOnOnesAPI}/newEvent`, payload);
            toast(SUCCESS_MESSAGES.CREATE('One on One event'), ToasterReduxType.SUCCESS);
            set((s) => {
              s.loading = 'succeeded';
              s.oneOnOneEvents.push({
                empEventId: response?.data?.data?.createdEmpEventDetails?.empEventId
              });
            });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.CREATE('One on One event'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        updateOneOnOneEvent: async (payload) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.post(`${oneOnOnesAPI}/newEvent`, payload);
            toast(SUCCESS_MESSAGES.UPDATE('One on One event'), ToasterReduxType.SUCCESS);
            set((s) => {
              s.loading = 'succeeded';
              s.oneOnOneEvents.push({
                empEventId: response?.data?.data?.updatedEmpEventDetails?.empEventId
              });
            });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.UPDATE('One on One event'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        fetchOneOnOneEventQA: async (empStatusId) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.get(
              `${oneOnOnesAPI}/empEventQA/${empStatusId}`
            );
            set((s) => { s.loading = 'succeeded'; s.oneOnOneEventQA = response?.data?.data; });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.FETCH('One on One Q&A'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        updateOneOnOneEventQA: async (payload) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.post(`${oneOnOnesAPI}/empEventQA`, payload);
            toast(SUCCESS_MESSAGES.SAVE('One on One Q&A'), ToasterReduxType.SUCCESS);
            set((s) => { s.loading = 'succeeded'; s.oneOnOneEventQA = response?.data?.data; });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.UPDATE('One on One Q&A'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        }
      })),
      'EventStore'
    ),
    { name: 'HRMS/EventStore' }
  )
);

export const eventSelectors = {
  loading: (s: EventStore) => s.loading,
  error: (s: EventStore) => s.error,
  eventRelatedData: (s: EventStore) => s.eventRelatedData,
  employeeEvents: (s: EventStore) => s.employeeEvents,
  oneOnOneEvents: (s: EventStore) => s.oneOnOneEvents,
  oneOnOneEventQA: (s: EventStore) => s.oneOnOneEventQA
};
