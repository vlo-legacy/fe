import {
  GetOtpsParams,
  OTP,
} from './type';
import { contactsHttp, kratosHttp, kratosIP, userHttp } from '@/service';

export type {
  OTP
} from './type';

export const findOtpSpamInfo = (phoneNumber: string) => {
  return kratosHttp.get<RequestSpamOTPInfo>({
    url: `/ory-admin/${encodeURIComponent(phoneNumber)}/find-otp-spam-info`,
  });
};


