import { PhoneTypeEnums, RoleEnums, UserStateEnums } from '@/constants/enums';

export interface SpamOTPInfo {
  phoneNumber:          string,
  loginSpamTime:        integer,
  registrationSpamTime: integer,
}

export interface RequestSpamOTPInfo {
  data: SpamOTPInfo,
  resultMetadata: any,
}
