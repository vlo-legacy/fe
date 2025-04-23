import { RoadRestrictedTraffic } from './types';
import { categoryHttp } from '@/service';

export const getList = (params: any) => {
  return categoryHttp.get<Service.PageResponse<RoadRestrictedTraffic>>({
    url: '/v1/road-restricted-traffic/list',
    params: params
  });
};
export const search = (params: any) => {
  return categoryHttp.get<Service.PageResponse<RoadRestrictedTraffic>>({
    url: '/v1/road-restricted-traffic/search',
    params: params
  });
};
export const getDetail = (id: number) => {
  return categoryHttp.get<Service.PageResponse<RoadRestrictedTraffic>>({
    url: `/v1/road-restricted-traffic/${id}`
  });
};
export const create = (body: any) => {
  return categoryHttp.post<Service.PageResponse<RoadRestrictedTraffic>>({
    url: '/v1/road-restricted-traffic',
    data: body
  });
};
export const update = (body: any) => {
  return categoryHttp.put<Service.PageResponse<RoadRestrictedTraffic>>({
    url: '/v1/road-restricted-traffic',
    data: body
  });
};
export const deletes = (id: string) => {
  return categoryHttp.delete<Service.PageResponse<RoadRestrictedTraffic>>({
    url: `/v1/road-restricted-traffic/${id}`
  });
};

export const exportExcel = ({ ...rest }) => {
  return categoryHttp.downloadFile(
    { url: '/v1/road-restricted-traffic/export', params: { ...rest } },
    { saveAs: true, noMessage: true }
  );
};
