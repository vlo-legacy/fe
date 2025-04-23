import { categoryHttp } from '@/service';

const modulEndpoint = '/v1/geo-elms';

export const getList = (params: any) => {
  return categoryHttp.get<Service.PageResponse<any>>({
    url: `${modulEndpoint}/list`,
    params: params
  });
};
export const search = (params: any) => {
  return categoryHttp.get<Service.PageResponse<any>>({
    url: `${modulEndpoint}/search`,
    params: params
  });
};
export const getDetail = (id: number) => {
  return categoryHttp.get<Service.PageResponse<any>>({
    url: `${modulEndpoint}/${id}`
  });
};
export const create = (body: any) => {
  return categoryHttp.post<Service.PageResponse<any>>({
    url: `${modulEndpoint}`,
    data: body
  });
};
export const update = (body: any) => {
  return categoryHttp.put<Service.PageResponse<any>>({
    url: `${modulEndpoint}`,
    data: body
  });
};
export const deleteOne = (id: string) => {
  return categoryHttp.delete<Service.PageResponse<any>>({
    url: `${modulEndpoint}/${id}`
  });
};
