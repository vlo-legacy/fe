import { PhoneTypeEnums, RoleEnums, UserStateEnums } from '@/constants/enums';

export interface GetOtpsParams {
  recipient: string;
  page: number;
  limit: number;
}

export interface OTP {
  id: string;
  status: number;
  type: number;
  recipient: string;
  body: string;
  subject: string;
  templateType: string;
  channel: string;
  sendCount: number;
  createdAt: string;
  updatedAt: string;
}
