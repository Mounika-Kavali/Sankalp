import * as CONSTANTS from "../constants/key-names";
import createLogger from "./logger";

function isTokenInStorage() {
  return window.localStorage.getItem(CONSTANTS.JWT_TOKEN) !== null;
}

function setItemInStorage(key: string, value: string | null) {
  const val = value ?? '';
  window.localStorage.setItem(key, val);
}

function getItemFromStorage(key: string) {
  return window.localStorage.getItem(key);
}

function removeItemInStorage(key: string) {
  window.localStorage.removeItem(key);
}

function clearStorage() {
  window.localStorage.clear();
}

function setCookie(name: string, value: string, days?: number) {
  let expires = '';
  if (days) {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    expires = `; expires=${date.toUTCString()}`;
  }
  document.cookie = `${name}=${encodeURIComponent(value)}${expires}; path=/`;
}

function getCookie(name: string) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    const part = parts.pop();
    if (part) return part.split(';').shift();
  }
  return null;
}

function deleteCookie(name: string) {
  document.cookie = `${name}=; path=/; Max-Age=0`;
}

function removeAllCookies() {
  const cookies = document.cookie.split(';');
  cookies.forEach((cookie) => {
    const eqPos = cookie.indexOf('=');
    const name = eqPos > -1 ? cookie.slice(0, eqPos) : cookie;
    deleteCookie(name.trim());
  });
}

const getJWTTokenData = () => {
  const logger = createLogger("GET_JWT");
  if (typeof window !== 'undefined') {
    try {
      const value = getCookie(CONSTANTS.JWT_TOKEN);
      if (value !== null && value !== undefined) {
        return value;
      }
      return '';
    } catch (err) {
      logger.error("Failed to get JWT Token:", err);
      return null;
    }
  }
  return '';
};

export {
  isTokenInStorage,
  setItemInStorage,
  getItemFromStorage,
  removeItemInStorage,
  clearStorage,
  setCookie,
  getCookie,
  deleteCookie,
  removeAllCookies,
  getJWTTokenData
};
