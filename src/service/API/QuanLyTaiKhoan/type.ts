import { PhoneTypeEnums, RoleEnums, UserStateEnums } from '@/constants/enums';

export interface Customer {
  id: string;
  phoneNumber: string;
  fullName?: string;
  joinAt?: string;
  status?: UserStateEnums;
  verified: boolean;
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

export interface AccountSystemResponse {
  id: string;
  state: UserStateEnums;
  traits: {
    accountName: string;
    role: RoleEnums;
  };
  createdAt: string;
}

export interface AccountSystemParams {
  page: number;
  state?: UserStateEnums;
  limit: number;
}

export interface CreateAccountPayload {
  credentials: {
    password?: {
      config?: {
        password?: string;
      };
    };
  };
  schema_id: string;
  state?: UserStateEnums;
  traits: {
    accountName?: string;
    role?: RoleEnums;
  };
}

export interface GetOtpsParams {
  phoneNumber: string;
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
