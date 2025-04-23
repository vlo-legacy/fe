import { TypeRoadTunnel } from './types';
import { categoryHttp } from '@/service';

export const getListRoadTunnel = (body: any) => {
  return categoryHttp.get<Service.PageResponse<TypeRoadTunnel>>({
    url: '/v1/structure/road-tunnel/search',
    params: body
  });
};
export const getDetailRoadTunnel = (id: any) => {
  return categoryHttp.get<Service.PageResponse<TypeRoadTunnel>>({
    url: `/v1/structure/road-tunnel/detail/${id}`
  });
};
export const createRoadTunnel = (body: any) => {
  return categoryHttp.post<Service.PageResponse<TypeRoadTunnel>>({
    url: '/v1/structure/road-tunnel',
    data: body
  });
};
export const updateRoadTunnel = (body: any) => {
  return categoryHttp.put<Service.PageResponse<TypeRoadTunnel>>({
    url: `/v1/structure/road-tunnel/${body.id}`,
    data: body
  });
};
export const deleteRoadTunnel = (id: string) => {
  return categoryHttp.delete<Service.PageResponse<TypeRoadTunnel>>({
    url: `/v1/structure/road-tunnel/${id}`
  });
};

export const exportExcel = ({ ...rest }) => {
  return categoryHttp.downloadFile(
    { url: '/v1/structure/road-tunnel/export', params: { ...rest } },
    { saveAs: true, noMessage: true }
  );
};
