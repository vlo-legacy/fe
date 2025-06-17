import { Customer, CustomerParams } from './type';
import { kratosIP } from '@/service';

export type { Customer, CustomerParams } from './type';

export const getIdentities = (params: CustomerParams) => {
  return kratosIP.get<Service.KratosPaginationResponse<Customer>>({
    url: `/admin/identities`,
    params
  });
};
