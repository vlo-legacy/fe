import { StatusEnums } from '@/constants/enums';
import { WardRes } from '@/service/API/QuanLyDiaGioi';

export interface ProvinceResGraphQL {
  provinces: {
    data: ProvinceRes[];
    pageInfo: {
      page: number;
      pageSize: number;
      totalElements: number;
      totalPages: number;
    };
  };
}

export interface ProvinceRes {
  id: string;
  name: string;
  code: string;
  status: StatusEnums;
  note: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export interface WardResGraphQL {
  wardsByProvinceCode: {
    data: WardRes[];
    pageInfo: {
      page: number;
      pageSize: number;
      totalElements: number;
      totalPages: number;
    };
  };
}
