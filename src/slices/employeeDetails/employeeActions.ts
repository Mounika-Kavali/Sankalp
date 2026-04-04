import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { AppThunk } from '@/store';
import { IEmpsRelatedData } from '@/interfaces/employeeInterface';
import { IEmployeeDetails } from './employeeTypes';
import httpService from '@/services/httpService';
import { showToast } from '@/slices/toaster/toasterSlice';
import { ERROR_MESSAGES } from '@/constants/messages';
import { ToasterReduxType } from '@/constants/enum';
import { employeeDetailsAPI } from '@/constants/APIs';

export interface EditEmployeePayload {
  [key: string]: string | number | boolean;
}

enum KeyMapping {
  'firstName' = 'FIRST NAME',
  'lastName' = 'LAST NAME',
  'displayName' = 'DISPLAY NAME',
  'bloodGroup' = 'BLOOD GROUP',
  'gender' = 'GENDER',
  'dateOfBirth' = 'DATE OF BIRTH',
  'maritalStatus' = 'MARITAL STATUS',
  'contactNo' = 'CONTACT NUMBER',
  'alternateContactNo' = 'ALTERNATE CONTACT NUMBER',
  'address' = 'ADDRESS',
}

const updateEmpData = (empDetails: IEmployeeDetails, formState: EditEmployeePayload) => {
  const updatedEmpDetails = { ...empDetails };
  Object.keys(updatedEmpDetails).forEach((key) => {
    const formKey = KeyMapping[key as keyof typeof KeyMapping];
    if (formKey && formState[formKey]) {
      const formValue = formState[formKey];
      updatedEmpDetails[key] = typeof formValue === 'number' ? String(formValue) : formValue;
    }
  });
  return updatedEmpDetails;
};

const getErrorMessage = (err: unknown, defaultMessage: string): string => {
  if (axios.isAxiosError(err) && err.response?.data?.message) {
    return err.response.data.message;
  }
  return defaultMessage;
};

export const fetchAllEmpDetailsAction = createAsyncThunk<IEmployeeDetails[], string>(
  'employeeDetails/fetchAll',
  async (params, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.get(`${employeeDetailsAPI}?${params}`);
      return response.data.data;
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.FETCH('employee list'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.FETCH(`employee list: ${err}`));
    }
  }
);

export const fetchEmpDetailsByIdAction = createAsyncThunk<IEmployeeDetails, string>(
  'employeeDetails/fetchById',
  async (employeeId, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.get(`${employeeDetailsAPI}/${employeeId}`);
      return response.data.data;
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.FETCH('employee details'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.FETCH(`employee details: ${err}`));
    }
  }
);

export const fetchEmpsRelatedDataAction = createAsyncThunk<IEmpsRelatedData, void>(
  'employeeDetails/fetchRelatedData',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await httpService.get(`${employeeDetailsAPI}/emps-related-data`);
      return response.data.data;
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.FETCH('related employee data'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.FETCH(`related employee data: ${err}`));
    }
  }
);

export const editEmpDetailsThunk = createAsyncThunk<void, { empDetails: IEmployeeDetails; editedData: EditEmployeePayload }>(
  'employeeDetails/editById',
  async ({ empDetails, editedData }, { dispatch, rejectWithValue }) => {
    try {
      const data = updateEmpData(empDetails, editedData);
      await httpService.post(`${employeeDetailsAPI}/empOnBoard`, { ...data });
    } catch (err) {
      const userMessage = getErrorMessage(err, ERROR_MESSAGES.UPDATE('employee details'));
      dispatch(showToast({ message: userMessage, type: ToasterReduxType.ERROR }));
      return rejectWithValue(ERROR_MESSAGES.UPDATE(`employee details: ${err}`));
    }
  }
);

export const editEmpDetailsAction =
  (empDetails: IEmployeeDetails, editedData: EditEmployeePayload): AppThunk =>
  async (dispatch) => {
    return dispatch(editEmpDetailsThunk({ empDetails, editedData }));
  };