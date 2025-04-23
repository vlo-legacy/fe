import path from 'path';
import { categoryHttp } from '@/service';

export const create = (body: any) => {
  return categoryHttp.post<Service.PageResponse<any>>({
    url: '/v1/config-dynamic-field',
    data: body
  });
};

export const getList = (params: { page: number; size: number; name: string | null; type: string | null }) => {
  return categoryHttp.get<Service.PageResponse<any>>({
    url: '/v1/config-dynamic-field/list',
    params: params
  });
};
