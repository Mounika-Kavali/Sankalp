import axios, { AxiosResponse } from "axios";
import { ERROR_MESSAGES } from "../constants/messages";

const successHandler = (response: AxiosResponse) => response.data.data ?? response.data ?? response;

const errorHandler = (
  error: Error,
  type: keyof typeof ERROR_MESSAGES,
  entity: string = "item"
) => {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      const errorMessage = error.response.data?.data?.errorDetails
        || error.response?.data?.message
        || ERROR_MESSAGES.AXIOS_ERROR;
      throw new Error(errorMessage);
    }
    throw new Error(ERROR_MESSAGES.AXIOS_ERROR);
  }

  const errorMessage = ERROR_MESSAGES[type];

  if (typeof errorMessage === "function") {
    throw new Error(errorMessage(entity));
  } else if (typeof errorMessage === "string") {
    throw new Error(errorMessage);
  }

  throw new Error(ERROR_MESSAGES.UNEXPECTED_ERROR);
};

export { successHandler, errorHandler };
