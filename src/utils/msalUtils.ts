import { IPublicClientApplication } from "@azure/msal-browser";
import { msalInstance } from "../../msalConfig";
import { deleteCookie, removeItemInStorage } from "./browserStorage";
import * as CONSTANTS from "../constants/key-names";

const removeItemsByPattern = (storage: Storage): void => {
  const keysToRemove: string[] = [];
  for (let i = 0; i < storage.length; i += 1) {
    const key = storage.key(i);
    if (key?.startsWith(CONSTANTS.MSAL_PREFIX)) {
      keysToRemove.push(key);
    }
  }
  keysToRemove.forEach((key) => {
    storage.removeItem(key);
  });
};

export const clearMsalState = (): void => {
  msalInstance.clearCache();
  deleteCookie(CONSTANTS.JWT_TOKEN);
  removeItemInStorage(CONSTANTS.JWT_TOKEN);
  removeItemInStorage(CONSTANTS.EMAIL);
  removeItemInStorage(CONSTANTS.EMPLOYEEID);
  removeItemsByPattern(localStorage);
  removeItemsByPattern(sessionStorage);
};

export const performFullLogout = async (
  instance: IPublicClientApplication
): Promise<unknown> => {
  clearMsalState();
  const unloadPromise = new Promise((resolve) => {
    window.addEventListener('beforeunload', () => {
      removeItemsByPattern(sessionStorage);
      resolve(undefined);
    });
  });
  await instance.logoutRedirect({
    postLogoutRedirectUri: "/"
  });
  return unloadPromise;
};
