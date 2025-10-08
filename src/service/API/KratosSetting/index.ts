import { WebHttpBase, kratosHttp, kratosHttpNonAuth } from '@/service';
import { getSessionStorageByName, getSessionStoreFlow } from '@/utilities/sessionStorage';
import { LOCAL_STORAGE } from '@/constants/common';
import { MFAFlow } from './type';

export const APP_CODE = `${import.meta.env.VITE_APP_CODE}`;

export const getSettingFlow = () => {
  const sessionToken = localStorage.getItem(LOCAL_STORAGE.SESSION_TOKEN);
  return kratosHttp.get<MFAFlow>({
    url: '/self-service/settings/api',
    headers: { Authorization: `Bearer ${sessionToken}` },
    withCredentials: false
  });
};

export const submitSettingFlow = (flowId: string, code: string, method: string) => {
  const sessionToken = localStorage.getItem(LOCAL_STORAGE.SESSION_TOKEN);
  const data: any = { method };

  if (method === 'totp' && code) {
    data.totp_code = code;
  } else if (method === 'totp_unlink') {
    data.totp_unlink = 'true';
  }
  return kratosHttp.post<MFAFlow>({
    url: `/self-service/settings?flow=${flowId}`,
    data,
    headers: { Authorization: `Bearer ${sessionToken}` },
    withCredentials: false
  });
}
