import { LOCAL_STORAGE } from '@/constants/common';
import { Login } from '@/service/API';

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
  const accessToken: any = window.localStorage.getItem(LOCAL_STORAGE.SESSION_TOKEN);
  return accessToken;
};

export const setAuthenticator = (value: any) => {
  setStorageByName(LOCAL_STORAGE.ACCESS_TOKEN, `Bearer ${value}`);
};

export const clearAccessToken = () => {
  window.localStorage.removeItem(LOCAL_STORAGE.ACCESS_TOKEN);
};

// user info by localStorage

export const getUserInfo = (): Login.KratosIdentity | null => {
  const userInfo: any = getStorageByName(LOCAL_STORAGE.USER_INFO);
  return userInfo ? JSON.parse(userInfo) : null;
};

export const setUserInfoStore = (value: Login.KratosIdentity) => {
  setStorageByName(LOCAL_STORAGE.USER_INFO, JSON.stringify(value));
};

export const clearUserInfo = () => {
  removeStorageByName(LOCAL_STORAGE.USER_INFO);
};
