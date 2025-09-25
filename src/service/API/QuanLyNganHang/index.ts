import { Bank, BankParams } from './type';
import { contactsHttp } from '@/service';

export type { Bank, BankParams };

export const getBanks = (params: BankParams) => {
  return contactsHttp.get<Service.PageResponse<Bank>>({
    url: `/v1/cms/bank`,
    params
  });
};

export const postBank = (formData: FormData) => {
  return contactsHttp.post<Service.Response<Bank>>({
    url: `/v1/cms/bank`,
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};

export const putBank = (id: string, formData: FormData) => {
  return contactsHttp.put<Service.Response<Bank>>({
    url: `/v1/cms/bank/${id}`,
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};

export const deleteBank = (id: string) => {
  return contactsHttp.delete<Service.Response<string>>({
    url: `/v1/cms/bank/${id}`
  });
};

export const patchBank = (id: string) => {
  return contactsHttp.patch<Service.Response<Bank>>({
    url: `/v1/cms/bank/${id}/status`
  });
};
