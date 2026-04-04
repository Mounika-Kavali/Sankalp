/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-unused-vars */
import { AxiosRequestConfig, AxiosResponse } from "axios";
import createHttpMiddleware from "../middlewares/httpMiddleware";

const http = createHttpMiddleware();

interface HttpService {
    get<T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>>;
    post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>>;
    delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>>;
  }

const httpService: HttpService = {
  get: (url, config = {}) => http.get(url, config),
  post: (url, data, config = {}) => http.post(url, data, config),
  delete: (url, config = {}) => http.delete(url, config)
};

export default httpService;
