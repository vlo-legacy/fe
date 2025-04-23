import { categoryHttp } from '@/service';

export const getDetailCTPT = (body: { id: string; type: string }) => {
  return categoryHttp.post<any>({
    url: `/v1/map/list`,
    data: body
  });
};
export const getListSearch = (body: { latitude: number; longitude: number; radius: number; type?: any[] }) => {
  return categoryHttp.get<any>({
    url: `/v1/map/search`,
    params: body
  });
};
