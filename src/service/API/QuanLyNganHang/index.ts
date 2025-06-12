import { Bank, BankParams } from './type';
import { cmsHttp } from '@/service';

export type { Bank, BankParams };

export const getBanks = (params: BankParams) => {
  return cmsHttp.get<Service.PageResponse<Bank>>({
    url: `/v1/banks`,
    params
  });
};

export const postBank = (data: Bank) => {
  return cmsHttp.post<Service.Response<Bank>>({
    url: `/v1/banks`,
    data
  });
};

export const putBank = (data: Bank, id: string) => {
  return cmsHttp.put<Service.Response<Bank>>({
    url: `/v1/banks/${id}`,
    data
  });
};

export const deleteBank = (id: string) => {
  return cmsHttp.delete<Service.Response<string>>({
    url: `/v1/banks/${id}`
  });
};

export const patchBank = (id: string) => {
  return cmsHttp.patch<Service.Response<Bank>>({
    url: `/v1/banks/${id}`
  });
};
