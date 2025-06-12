import { LOCAL_STORAGE } from '@/constants/common';

export const setStorageByName = (key: string, value: any) => {
  window.localStorage.setItem(key, value);
};

export const getStorageByName = (key: string) => {
  const item = window.localStorage.getItem(key);
  return item;
};

export const removeStorageByName = (key: string) => {
  window.localStorage.removeItem(key);
};

export const clearAllStorage = () => {
  window.localStorage.clear();
};

// authen by localStorage

export const getAuthenticator = () => {
  const accessToken: any = window.localStorage.getItem(LOCAL_STORAGE.ACCESS_TOKEN);
  return accessToken;
};

export const setAuthenticator = (value: any) => {
  setStorageByName(LOCAL_STORAGE.ACCESS_TOKEN, value);
};

export const clearAccessToken = () => {
  window.localStorage.removeItem(LOCAL_STORAGE.ACCESS_TOKEN);
};
