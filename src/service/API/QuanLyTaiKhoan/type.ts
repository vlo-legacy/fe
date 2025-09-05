import { PhoneTypeEnums, UserStateEnums } from '@/constants/enums';

export interface Customer {
  id: string;
  phoneNumber: string;
  fullName?: string;
  joinAt?: string;
  status?: UserStateEnums;
}

export interface CustomerParams extends Param.PageParams {
  keySearch?: string;
  status?: UserStateEnums;
}

export interface ImportPhoneResponse {
  totalRows: number;
  successRows: number;
  failedRows: number;
  skippedRows: number;
  errors: string[];
  skippedPhones: string[];
  message: string;
}

export interface UpdatePhoneNumberPayload {
  phoneNumber: string;
  name: string;
  phoneType: PhoneTypeEnums;
}
