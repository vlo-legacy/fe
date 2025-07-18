import { Customer, CustomerParams } from './type';
import { userHttp } from '@/service';

export type { Customer, CustomerParams } from './type';

export const getUsers = (params: CustomerParams) => {
  return userHttp.get<Service.PageResponse<Customer>>({
    url: `/v1/users`,
    params
  });
};
