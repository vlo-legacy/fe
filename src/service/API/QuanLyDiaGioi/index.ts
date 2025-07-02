import { ProvinceReq, ProvinceRes, WardReq, WardRes } from './type';
import { cmsHttp } from '@/service';

export type { ProvinceRes, WardRes, ProvinceReq, WardReq };

export const getListProvince = (params: Param.PageParams) => {
  return cmsHttp.get<Service.PageResponse<ProvinceRes>>({
    url: `/v1/provinces`,
    params: { ...params, sort: 'code' }
  });
};

export const getListWardByProvinceCode = (params: Param.PageParams, provinceCode: string) => {
  return cmsHttp.get<Service.PageResponse<WardRes>>({
    url: `/v1/wards/by-province/${provinceCode}`,
    params: { ...params, sort: 'orderIndex' }
  });
};

export const createProvince = (data: ProvinceReq) => {
  return cmsHttp.post<Service.PageResponse<ProvinceRes>>({
    url: `/v1/provinces`,
    data
  });
};

export const createWard = (data: WardReq) => {
  return cmsHttp.post<Service.PageResponse<WardRes>>({
    url: `/v1/wards`,
    data
  });
};

export const updateProvince = (id: string, data: ProvinceReq) => {
  return cmsHttp.put<Service.PageResponse<ProvinceRes>>({
    url: `/v1/provinces/${id}`,
    data
  });
};

export const updateWard = (id: string, data: WardReq) => {
  return cmsHttp.put<Service.PageResponse<WardRes>>({
    url: `/v1/wards/${id}`,
    data
  });
};

export const deleteProvinceById = (id: string) => {
  return cmsHttp.delete<Service.PageResponse<ProvinceRes>>({
    url: `/v1/provinces/${id}`
  });
};

export const deleteWardById = (id: string) => {
  return cmsHttp.delete<Service.PageResponse<WardRes>>({
    url: `/v1/wards/${id}`
  });
};

export const searchWardsByKeyword = (params: { keyword: string; page?: number; size?: number }) => {
  return cmsHttp.get<Service.PageResponse<WardRes>>({
    url: '/v1/wards/search',
    params: {
      keyword: params.keyword,
      page: params.page ?? 0,
      size: params.size ?? 20
    }
  });
};
