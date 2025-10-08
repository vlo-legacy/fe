import { KratosIdentity, KratosSessionFlow, KratosSessionToken, KratosSessionWhoami, LoginRequest } from './type';
import { WebHttpBase, kratosHttp, kratosHttpNonAuth } from '@/service';
import { getSessionStoreFlow } from '@/utilities/sessionStorage';
import { getAuthenticator } from '@/utilities/localStorage';

export const APP_CODE = `${import.meta.env.VITE_APP_CODE}`;

export type { KratosSessionFlow, KratosSessionToken, LoginRequest, KratosSessionWhoami, KratosIdentity };

export const Login = (req: any) => {
  return WebHttpBase.post<Service.Response<any>>(
    { url: '/api/auth/login', data: req },
    {
      errorMessageMode: 'none'
    }
  );
};

export const getUser = () => {
  return WebHttpBase.get<Service.Response<any>>(
    { url: '/api/user/currentUser' },
    {
      errorMessageMode: 'none'
    }
  );
};

export const forgotPassword = (body: any) => {
  return WebHttpBase.post<Service.Response<any>>({
    url: '/api/auth/forgot-password',
    data: body
  });
};

export const changePassword = (body: any) => {
  return WebHttpBase.post<Service.Response<any>>({
    url: '/api/auth/reset-password',
    data: body
  });
};

export const getSessionFlow = () => {
  return kratosHttpNonAuth.get<KratosSessionFlow>({
    url: '/self-service/login/api?refresh=true',
    withCredentials: false
  });
};

export const getSessionToken = (loginRequest: LoginRequest) => {
  const idFlow = getSessionStoreFlow()?.id;
  return kratosHttpNonAuth.post<KratosSessionToken>({
    url: `/self-service/login`,
    params: {
      flow: idFlow
    },
    data: loginRequest,
    withCredentials: false
  });
};

export const getSessionWhoami = () => {
  return kratosHttp.get<KratosSessionWhoami>({
    url: `/sessions/whoami`
  });
};

export const getSessionFlowAAL2 = () => {
  const token = getAuthenticator()
  return kratosHttp.get<KratosSessionFlow>({
    url: '/self-service/login/api',
    params: {
      aal: 'aal2',
      refresh: true
    },
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
};

export const submitTOTPVerification = (flowId: string, data: any) => {
  const token = getAuthenticator()
  return kratosHttp.post<any>({
    url: `/self-service/login?flow=${flowId}`,
    data,
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

export const logout = () => {
  const token = getAuthenticator()
  return kratosHttp.delete<any>({
    url: `/self-service/logout/api`,
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}