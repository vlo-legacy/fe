import {
  AccountSystemParams,
  AccountSystemResponse,
  CreateAccountPayload,
  Customer,
  CustomerParams,
  GetOtpsParams,
  ImportPhoneResponse,
  OTP,
  UpdatePhoneNumberPayload
} from './type';
import { contactsHttp, kratosHttp, kratosIP, userHttp } from '@/service';

export type {
  AccountSystemParams,
  AccountSystemResponse,
  Customer,
  CustomerParams,
  UpdatePhoneNumberPayload,
  CreateAccountPayload,
  GetOtpsParams,
  OTP
} from './type';

export const getUsers = (params: CustomerParams) => {
  return userHttp.get<Service.PageResponse<Customer>>({
    url: `/v1/users`,
    params
  });
};

export const importPhone = (file: FormData) => {
  return contactsHttp.formData<Service.Response<ImportPhoneResponse>>({
    url: `/v1/phone-number-import`,
    data: file
  });
};

export const getTemplateImportPhone = () => {
  return contactsHttp.downloadFile({
    url: `/v1/phone-number-import/template`
  });
};

export const updatePhoneNumber = (data: UpdatePhoneNumberPayload) => {
  return contactsHttp.post<Service.Response<any>>({
    url: `/v1/cms/phone-number/update`,
    data
  });
};

export const getAccountSystem = (params: AccountSystemParams) => {
  return kratosHttp.get<Service.PageResponse<AccountSystemResponse>>({
    url: `/ory-admin/identities?schema_id=admin`,
    params
  });
};

export const createAccountSystem = (data: CreateAccountPayload) => {
  return kratosIP.post<Service.Response<any>>({
    url: `/admin/identities`,
    data
  });
};

export const updateAccountSystem = (id: string, data: CreateAccountPayload) => {
  return kratosIP.put<Service.Response<any>>({
    url: `/admin/identities/${id}`,
    data
  });
};

export const getOtps = (params: GetOtpsParams) => {
  return kratosHttp.get<Service.PageResponse<OTP>>({
    url: `/ory-admin/${params.phoneNumber}/otps`,
    params: {
      page: params.page,
      limit: params.limit
    }
  });
};

export const unbanOTP = (phoneNumber: string) => {
  return kratosHttp.put<Service.Response<any>>({
    url: `/ory-admin/${phoneNumber}/otps:unblock`
  });
};

export const verifyAccount = (id: string) => {
  return userHttp.patch<Service.Response<boolean>>({
    url: `/v1/users/verify/${id}`
  });
};
