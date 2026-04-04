/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable import/no-cycle */
import axios from "axios";
import { AnyAction } from "@reduxjs/toolkit";
import { AppDispatch } from "../store";
import httpService from "../services/httpService";
import { showToast } from "../slices/toaster/toasterSlice";
import { ToasterReduxType } from "../constants/enum";

export interface RequestAction<T extends string> extends AnyAction {
  type: T;
}

export interface FailureAction<T extends string> extends AnyAction {
  type: T;
  errorMessage: string;
}

interface SuccessAction<T extends string, P> extends AnyAction {
  type: T;
  payload: P;
}

export const createRequestAction = <T extends string>(type: T): RequestAction<T> => ({
  type
});

export const createFailureAction = <T extends string>(
  type: T,
  errorMessage: string
): FailureAction<T> => ({
    type,
    errorMessage
  });

export const createSuccessAction = <T extends string, P>(
  type: T,
  payload: P
): SuccessAction<T, P> => ({
    type,
    payload
  });

export interface ApiResponse<T = any> {
  data: T;
  [key: string]: any;
}

export const createAsyncAction = <T extends string, P>(
  actionTypes: {
      request: T;
      success: T;
      failure: T;
    },
  apiCall: () => Promise<ApiResponse>,
  errorMessagePrefix: string,
  options?: {
      successMessage?: string;
      isGetMethod?: boolean;
      mapResponseToPayload?: (_response: any) => P;
    }
) => async (dispatch: AppDispatch) => {
    dispatch(createRequestAction(actionTypes.request));
    try {
      const response = await apiCall();
      if (response?.data?.status === "success") {
        const payload = options?.mapResponseToPayload
          ? options.mapResponseToPayload(response) : response?.data;

        dispatch(createSuccessAction(actionTypes.success, payload));
      } else {
        dispatch(createSuccessAction(actionTypes.success, {}));
      }
      if (!options?.isGetMethod && options?.successMessage) {
        dispatch(showToast({
          message: options.successMessage,
          type: ToasterReduxType.SUCCESS
        }));
      }
    } catch (err) {
      console.log("err", err);
      const errorMessage = axios.isAxiosError(err) && err.response?.data?.message
        ? err.response.data.message
        : errorMessagePrefix;
      dispatch(showToast({ message: errorMessage, type: ToasterReduxType.ERROR }));
      dispatch(createFailureAction(actionTypes.failure, errorMessage));
    }
  };

export const createGetApiCall = (
  baseUrl: string,
  id?: string
) => () => httpService.get(id ? `${baseUrl}/${id}` : baseUrl);

export const createPostApiCall = <T>(
  baseUrl: string,
  payload: T,
  id?: string
) => () => httpService.post(id ? `${baseUrl}/${id}` : baseUrl, payload);
