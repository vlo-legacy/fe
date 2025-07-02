import { StatusEnums } from '@/constants/enums';

export interface ProvinceReq {
  name: string;
  code: string;
  status: StatusEnums;
  note: string;
}

export interface ProvinceRes {
  id: string;
  name: string;
  code: string;
  status: StatusEnums;
  note: string;
}

export interface WardReq {
  name: string;
  code: string;
  status: StatusEnums;
  orderIndex: number;
  provinceCode: string;
  note: string;
}

export interface WardRes {
  id: string;
  name: string;
  code: string;
  status: StatusEnums;
  orderIndex: number;
  provinceCode: string;
  note: string;
}
