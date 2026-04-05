/* eslint-disable no-param-reassign */
/**
 * EMPLOYEE DETAILS STORE — Zustand
 * ─────────────────────────────────────────────────────────────────────────────
 * RTK equivalent → src/slices/employeeDetails/
 *
 * CONCEPTS COVERED IN THIS FILE:
 *  1. Array state management
 *  2. Nested object state (empRelatedData)
 *  3. Parameterized selectors (find by ID)
 *  4. AppThunk pattern replaced by plain async functions
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import axios from 'axios';
import type { IEmpsRelatedData } from '@/interfaces/employeeInterface';
import httpService from '@/services/httpService';
import { ERROR_MESSAGES } from '@/constants/messages';
import { ToasterReduxType } from '@/constants/enum';
import { employeeDetailsAPI } from '@/constants/APIs';
import type { LoadingState } from '../types/shared.types';
import { useToasterStore } from './toasterStore';
import logger from '../middleware/logger.middleware';

// ─── Types (mirrors employeeTypes.ts) ────────────────────────────────────────
export interface IEmployeeDetails {
  employeeId: string;
  salutation: string;
  firstName: string;
  lastName: string;
  fullName?: string;
  dateOfBirth: string;
  displayName: string;
  gender: string;
  maritalStatus: string;
  bloodGroup: string;
  auth0id: string;
  employeeNumber: string;
  email: string;
  contactNo: string;
  alternateContactNo: string;
  residenceNumber: string;
  employeeTypeId: string;
  dateOfJoining: string;
  address: string;
  departmentId: string;
  isHeadOfDept: boolean;
  roleId: string;
  workLocationId: string;
  startDate: string;
  profileUrl: string;
  manager: string;
  managerId: string;
  department: string;
  designation: string;
  gradeName: string;
  workLocationName: string;
  [key: string]: string | undefined | boolean;
}

export interface EditEmployeePayload {
  [key: string]: string | number | boolean;
}

interface EmployeeDetailsState {
  loading: LoadingState;
  data: IEmployeeDetails;
  allEmployee: IEmployeeDetails[];
  empRelatedData: IEmpsRelatedData;
  error: string | null;
}

interface EmployeeDetailsActions {
  fetchAllEmpDetails: (_params: string) => Promise<void>;
  fetchEmpDetailsById: (_employeeId: string) => Promise<void>;
  fetchEmpsRelatedData: () => Promise<void>;
  editEmpDetails: (
    _empDetails: IEmployeeDetails,
    _editedData: EditEmployeePayload,
  ) => Promise<void>;
}

export type EmployeeDetailsStore = EmployeeDetailsState & EmployeeDetailsActions;

const getDefaultEmployee = (): IEmployeeDetails => ({
  salutation: '',
  employeeId: '',
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  displayName: '',
  gender: '',
  maritalStatus: '',
  bloodGroup: '',
  auth0id: '',
  employeeNumber: '',
  email: '',
  contactNo: '',
  alternateContactNo: '',
  residenceNumber: '',
  employeeTypeId: '',
  dateOfJoining: '',
  address: '',
  departmentId: '',
  isHeadOfDept: false,
  roleId: '',
  workLocationId: '',
  startDate: '',
  profileUrl: '',
  manager: '',
  managerId: '',
  department: '',
  designation: '',
  gradeName: '',
  workLocationName: ''
});

const getDefaultRelatedData = (): IEmpsRelatedData => ({
  departmentsList: [],
  designationGradesList: [],
  empTypesList: [],
  locationsList: [],
  roleTypesList: []
});

const getErrorMessage = (err: unknown, defaultMessage: string): string => {
  if (axios.isAxiosError(err) && err.response?.data?.message) {
    return err.response.data.message;
  }
  return defaultMessage;
};

const toast = (message: string, type: ToasterReduxType) => useToasterStore
  .getState().showToast(message, type);

const initialState: EmployeeDetailsState = {
  loading: 'idle',
  data: getDefaultEmployee(),
  allEmployee: [],
  empRelatedData: getDefaultRelatedData(),
  error: null
};

export const useEmployeeDetailsStore = create<EmployeeDetailsStore>()(
  devtools(
    logger(
      immer((set) => ({
        ...initialState,

        fetchAllEmpDetails: async (params) => {
          set((s) => { s.loading = 'pending'; s.error = null; });
          try {
            const response = await httpService.get(`${employeeDetailsAPI}?${params}`);
            set((s) => { s.loading = 'succeeded'; s.allEmployee = response.data.data; });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.FETCH('employee list'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        fetchEmpDetailsById: async (employeeId) => {
          set((s) => { s.loading = 'pending'; s.error = null; });
          try {
            const response = await httpService.get(`${employeeDetailsAPI}/${employeeId}`);
            set((s) => { s.loading = 'succeeded'; s.data = response.data.data; });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.FETCH('employee details'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        fetchEmpsRelatedData: async () => {
          set((s) => { s.loading = 'pending'; });
          try {
            const response = await httpService.get(`${employeeDetailsAPI}/emps-related-data`);
            set((s) => { s.loading = 'succeeded'; s.empRelatedData = response.data.data; });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.FETCH('related employee data'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        },

        editEmpDetails: async (empDetails, editedData) => {
          set((s) => { s.loading = 'pending'; });
          try {
            const updated = { ...empDetails };
            const keyMap: Record<string, string> = {
              firstName: 'FIRST NAME',
              lastName: 'LAST NAME',
              displayName: 'DISPLAY NAME',
              bloodGroup: 'BLOOD GROUP',
              gender: 'GENDER',
              dateOfBirth: 'DATE OF BIRTH',
              maritalStatus: 'MARITAL STATUS',
              contactNo: 'CONTACT NUMBER',
              alternateContactNo: 'ALTERNATE CONTACT NUMBER',
              address: 'ADDRESS'
            };
            Object.keys(updated).forEach((key) => {
              const formKey = keyMap[key];
              if (formKey && editedData[formKey]) {
                const v = editedData[formKey];
                updated[key] = typeof v === 'number' ? String(v) : v;
              }
            });
            await httpService.post(`${employeeDetailsAPI}/empOnBoard`, { ...updated });
            set((s) => { s.loading = 'succeeded'; s.data = updated; });
          } catch (err) {
            const msg = getErrorMessage(err, ERROR_MESSAGES.UPDATE('employee details'));
            toast(msg, ToasterReduxType.ERROR);
            set((s) => { s.loading = 'failed'; s.error = msg; });
          }
        }
      })),
      'EmployeeDetailsStore'
    ),
    { name: 'HRMS/EmployeeDetailsStore' }
  )
);

// ─── Selectors ────────────────────────────────────────────────────────────────
export const employeeDetailsSelectors = {
  loading: (s: EmployeeDetailsStore) => s.loading,
  error: (s: EmployeeDetailsStore) => s.error,
  data: (s: EmployeeDetailsStore) => s.data,
  allEmployees: (s: EmployeeDetailsStore) => s.allEmployee,
  empRelatedData: (s: EmployeeDetailsStore) => s.empRelatedData,
  departmentsList: (s: EmployeeDetailsStore) => s.empRelatedData.departmentsList,
  designationGrades: (s: EmployeeDetailsStore) => s.empRelatedData.designationGradesList,
  roleTypesList: (s: EmployeeDetailsStore) => s.empRelatedData.roleTypesList,
  employeeById: (id: string) => (s: EmployeeDetailsStore) => s.allEmployee
    .find((e) => e.employeeId === id) ?? null
};
