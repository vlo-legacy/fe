import { UserStateEnums } from '@/constants/enums';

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
