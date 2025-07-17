import { StatusEnums } from '@/constants/enums';

export interface Bank {
  id: string;
  name: string;
  code: string;
  swiftCode: string;
  imageUrl: string;
  status: StatusEnums;
}

export interface BankParams extends Param.PageParams {
  keyword?: string;
}

export interface BankPostData {
  data?: string;
  iconFile?: FormData;
}
