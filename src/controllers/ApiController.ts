import httpService from "../services/httpService";
import { errorHandler, successHandler } from "../utils/requestHandler";

const fetchItems = async (baseUrl: string, payload?: object) => {
  try {
    const response = await httpService.get(baseUrl, payload);
    return successHandler(response);
  } catch (error) {
    return errorHandler(error as Error, "FETCH");
  }
};

const createItems = async (baseUrl: string, payload: object) => {
  try {
    const response = await httpService.post(baseUrl, payload);
    return successHandler(response);
  } catch (error) {
    return errorHandler(error as Error, "CREATE");
  }
};

const updateItems = async (baseUrl: string, payload: object) => {
  try {
    const response = await httpService.post(baseUrl, payload);
    return successHandler(response);
  } catch (error) {
    return errorHandler(error as Error, "UPDATE");
  }
};

const deleteItems = async (baseUrl: string) => {
  try {
    const response = await httpService.delete(baseUrl);
    return successHandler(response);
  } catch (error) {
    return errorHandler(error as Error, "DELETE");
  }
};

export {
  fetchItems, createItems, updateItems, deleteItems
};
