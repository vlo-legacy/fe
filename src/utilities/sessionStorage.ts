import dayjs from 'dayjs';
import { LOCAL_STORAGE } from '@/constants/common';
import { KratosSessionFlow } from '@/service/API/Login';

export const setSessionStorageByName = (key: string, value: any) => {
  window.sessionStorage.setItem(key, value);
};

export const getSessionStorageByName = (key: string) => {
  const item = window.sessionStorage.getItem(key);
  return item;
};

export const removeSessionStorageByName = (key: string) => {
  window.sessionStorage.removeItem(key);
};

export const setSessionFlow = (value: KratosSessionFlow) => {
  setSessionStorageByName(LOCAL_STORAGE.SESSION_FLOW, JSON.stringify(value));
};

export const getSessionStoreFlow = (): KratosSessionFlow | null => {
  const sessionFlow = getSessionStorageByName(LOCAL_STORAGE.SESSION_FLOW);
  return sessionFlow ? JSON.parse(sessionFlow) : null;
};

export const checkExpiredSessionFlow = (): boolean => {
  const sessionFlow = getSessionStoreFlow();
  if (!sessionFlow) return false;
  const expiresAt = dayjs(sessionFlow.expires_at);
  const now = dayjs();
  return expiresAt.isBefore(now);
};
