import { BankStatusEnums } from '@/constants/enums';

export interface Bank {
  id: string;
  name: string;
  code: string;
  swift_code: string;
  image_url: string;
  status: BankStatusEnums;
  hotline?: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface BankParams extends Param.PageParams {
  keyword?: string;
}

export interface BankPostData {
  data?: string;
  iconFile?: FormData;
}
