import {
  GetOtpsParams,
  OTP,
} from './type';
import { contactsHttp, kratosHttp, kratosIP, userHttp } from '@/service';

export type {
  OTP
} from './type';

export const getOtps = (params: GetOtpsParams) => {
  return kratosHttp.get<Service.PageResponse<OTP>>({
    url: `/ory-admin/otps`,
    params: {
      page: params.page + 1,
      limit: params.limit,
      ...params.recipient && { recipient: params.recipient },
    }
  });
};


