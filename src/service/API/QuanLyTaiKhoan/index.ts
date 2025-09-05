import { Customer, CustomerParams, ImportPhoneResponse, UpdatePhoneNumberPayload } from './type';
import { contactsHttp, userHttp } from '@/service';

export type { Customer, CustomerParams, UpdatePhoneNumberPayload } from './type';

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
