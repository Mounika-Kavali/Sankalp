/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable max-len */
/* eslint-disable import/prefer-default-export */
import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  FetchEmployeePerformanceParams,
  ApiResponse,
  Employee,
  EmployeePerformanceRecord
} from '@/interfaces/employeePerformanceInterface';
import httpService from '@/services/httpService';
import { employeePerformanceOverviewAPI } from '@/constants/APIs';
import { ERROR_MESSAGES } from '@/constants/modules/performanceOverview';
import transformEmployeePerformanceRecords from '@/utils/dataTransformerUtils/employeeTransformers';

type ProcessResult = { type: 'success'; payload: Employee[] } | { type: 'failure'; errorMessage: string };

const processApiResponseData = (response: any): ProcessResult => {
  if (response.status === 402) {
    return { type: 'success', payload: [] };
  }

  const rawApiData: ApiResponse = response.data;

  if (rawApiData.status === 'success' && Array.isArray(rawApiData.data)) {
    const transformedEmployees: Employee[] = transformEmployeePerformanceRecords(
      rawApiData.data as EmployeePerformanceRecord[]
    );
    return { type: 'success', payload: transformedEmployees };
  }

  const isEmptyOrNullData = rawApiData.data === null || rawApiData.data === undefined;
  const isEmptyArrayData = Array.isArray(rawApiData.data) && rawApiData.data.length === 0;
  const isEmptyObjectData = typeof rawApiData.data === 'object' && rawApiData.data !== null && Object.keys(rawApiData.data).length === 0;

  if (isEmptyOrNullData || isEmptyArrayData || isEmptyObjectData) {
    return { type: 'success', payload: [] };
  }

  const errorMessage = rawApiData.message ?? ERROR_MESSAGES.API_INVALID_RESPONSE;
  return { type: 'failure', errorMessage };
};

export const fetchEmployeePerformanceOverviewAction = createAsyncThunk<Employee[], FetchEmployeePerformanceParams>(
  'employeePerformance/fetchOverview',
  async (params, { rejectWithValue }) => {
    if (!params.employeeId) {
      return rejectWithValue(ERROR_MESSAGES.EMPLOYEE_ID_REQUIRED);
    }

    try {
      const queryParams = new URLSearchParams({ employeeId: params.employeeId });
      const fullUrl = `${employeePerformanceOverviewAPI}?${queryParams.toString()}`;

      const response = await httpService.get<ApiResponse>(fullUrl);
      const result = processApiResponseData(response);

      if (result.type === 'success') {
        return result.payload;
      }
      return rejectWithValue(result.errorMessage);
    } catch (error: any) {
      if (error.response && error.response.status === 402) {
        return []; // Treat 402 as success with empty data
      }

      let errorMessage: string;
      if (error.response) {
        errorMessage = error.response.data?.message ?? `API returned status: ${error.response.status} ${error.response.statusText ?? ''}`;
      } else {
        errorMessage = error.message ?? ERROR_MESSAGES.UNEXPECTED_FETCH_ERROR;
      }

      return rejectWithValue(errorMessage);
    }
  }
);
