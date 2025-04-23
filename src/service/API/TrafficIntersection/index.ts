import { TrafficIntersection } from './types';
import { categoryHttp } from '@/service';

export const getListTrafficIntersection = (body: any) => {
  return categoryHttp.post<Service.PageResponse<TrafficIntersection>>({
    url: '/v1/intersections/search',
    data: body
  });
};
export const getDetailTrafficIntersection = (id: number) => {
  return categoryHttp.get<Service.PageResponse<TrafficIntersection>>({
    url: `/v1/intersections/${id}`
  });
};
export const createTrafficIntersection = (body: any) => {
  return categoryHttp.formData<Service.PageResponse<TrafficIntersection>>({
    url: '/v1/intersections',
    data: body
  });
};
export const updateTrafficIntersection = (body: any) => {
  return categoryHttp.formData<Service.PageResponse<TrafficIntersection>>({
    url: `/v1/intersections`,
    data: body
  });
};

export const deleteTrafficIntersection = (id: string) => {
  return categoryHttp.delete<Service.PageResponse<TrafficIntersection>>({
    url: `/v1/intersections/${id}`
  });
};

export const exportExcel = ({ ...rest }) => {
  return categoryHttp.downloadFilePost(
    { url: '/v1/intersections/export', params: { ...rest } },
    { saveAs: true, noMessage: true }
  );
};

// ----------------------------------------------------
// danh sách tuyến đường thuộc nút

export const getListIntersectionRoad = (body: any) => {
  return categoryHttp.post<Service.PageResponse<TrafficIntersection>>({
    url: '/v1/intersection-road/search',
    data: body
  });
};
export const getDetailIntersectionRoad = (id: number) => {
  return categoryHttp.get<Service.PageResponse<TrafficIntersection>>({
    url: `/v1/intersection-road/${id}`
  });
};
export const createIntersectionRoad = (body: any) => {
  return categoryHttp.post<Service.PageResponse<TrafficIntersection>>({
    url: '/v1/intersection-road',
    data: body
  });
};
export const updateIntersectionRoad = (body: any) => {
  return categoryHttp.put<Service.PageResponse<TrafficIntersection>>({
    url: `/v1/intersection-road/${body.id}`,
    data: body
  });
};

export const deleteIntersectionRoad = (id: string) => {
  return categoryHttp.delete<Service.PageResponse<TrafficIntersection>>({
    url: `/v1/intersection-road/${id}`
  });
};

export const exportExcelIntersectionRoad = ({ ...rest }) => {
  return categoryHttp.downloadFilePost(
    { url: '/v1/intersection-road/export', params: { ...rest } },
    { saveAs: true, noMessage: true }
  );
};

//-------------------------------------------------------------

export const getListRoad = (params: any) => {
  return categoryHttp.get<Service.PageResponse<any>>({
    url: '/v1/road-face-distance/list',
    params: params
  });
};
