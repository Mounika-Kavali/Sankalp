import axios from 'axios';
import { getJWTTokenData } from '../utils/browserStorage';

const baseURL = import.meta.env.VITE_API_BASE_URL;

const createHttpMiddleware = () => {
  const headers = {
    'Content-Type': 'application/json'
  };

  const instance = axios.create({
    baseURL,
    headers
  });

  instance.interceptors.request.use(
    (config) => {
      const token = getJWTTokenData() || '';
      if (token) {
        // eslint-disable-next-line no-param-reassign
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error instanceof Error ? error : new Error('Request Error'))
  );

  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (axios.isAxiosError(error)) {
        return Promise.reject(error);
      }

      const errorMessage = typeof error === 'string' ? error : 'Unknown response error';
      return Promise.reject(new Error(errorMessage));
    }
  );
  return instance;
};

export default createHttpMiddleware;
