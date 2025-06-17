import { KratosIdentity, KratosSessionFlow, KratosSessionToken, KratosSessionWhoami, LoginRequest } from './type';
import { INTERNAL_SERVICE_JWT_TEMPLATE } from '@/constants/common';
import { WebHttpBase, kratosHttp, kratosHttpNonAuth } from '@/service';
import { getSessionStoreFlow } from '@/utilities/sessionStorage';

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
    url: '/self-service/login/api'
  });
};

export const getSessionToken = (loginRequest: LoginRequest) => {
  const idFlow = getSessionStoreFlow()?.id;
  return kratosHttpNonAuth.post<KratosSessionToken>({
    url: `/self-service/login`,
    params: {
      flow: idFlow
    },
    data: loginRequest
  });
};

export const getSessionWhoami = () => {
  return kratosHttp.get<KratosSessionWhoami>({
    url: `/sessions/whoami`,
    params: {
      tokenize_as: INTERNAL_SERVICE_JWT_TEMPLATE
    }
  });
};
