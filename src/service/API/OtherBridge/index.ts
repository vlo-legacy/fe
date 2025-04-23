import { OtherBridge } from './types';
import { categoryHttp } from '@/service';

export const getListOtherBridge = (body: any) => {
  return categoryHttp.get<Service.PageResponse<OtherBridge>>({
    url: '/v1/structure/other-bridge/search',
    params: body
  });
};
export const getDetailOtherBridge = (id: number) => {
  return categoryHttp.get<Service.PageResponse<OtherBridge>>({
    url: `/v1/structure/other-bridge/detail/${id}`
  });
};
export const createOtherBridge = (body: any) => {
  return categoryHttp.post<Service.PageResponse<OtherBridge>>({
    url: '/v1/structure/other-bridge',
    data: body
  });
};
export const updateOtherBridge = (body: any) => {
  return categoryHttp.put<Service.PageResponse<OtherBridge>>({
    url: `/v1/structure/other-bridge/${body.id}`,
    data: body
  });
};
export const deleteOtherBridge = (id: string) => {
  return categoryHttp.delete<Service.PageResponse<OtherBridge>>({
    url: `/v1/structure/other-bridge/${id}`
  });
};

export const exportExcel = ({ ...rest }) => {
  return categoryHttp.downloadFile(
    { url: '/v1/structure/other-bridge/export', params: { ...rest } },
    { saveAs: true, noMessage: true }
  );
};
