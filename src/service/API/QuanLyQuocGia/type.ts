import { StatusEnums } from '@/constants/enums';

export interface Country {
  id: string;
  name: string;
  code: string;
  phoneCode: string;
  ordinal: number;
  imageUrl: string;
  status: StatusEnums;
}

export interface CountryParams extends Param.PageParams {
  keyword?: string;
}
