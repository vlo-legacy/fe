import { LevelCrossings } from './types';
import { categoryHttp } from '@/service';

export const getListLevelCrossing = (body: any) => {
  return categoryHttp.get<Service.PageResponse<LevelCrossings>>({
    url: '/v1/structure/level-crossing/search',
    params: body
  });
};
export const getDetailLevelCrossing = (id: any) => {
  return categoryHttp.get<Service.PageResponse<LevelCrossings>>({
    url: `/v1/structure/level-crossing/detail/${id}`
  });
};
export const createLevelCrossing = (body: any) => {
  return categoryHttp.post<Service.PageResponse<LevelCrossings>>({
    url: '/v1/structure/level-crossing',
    data: body
  });
};
export const updateLevelCrossing = (body: any) => {
  return categoryHttp.put<Service.PageResponse<LevelCrossings>>({
    url: `/v1/structure/level-crossing/${body.id}`,
    data: body
  });
};
export const deleteLevelCrossing = (id: string) => {
  return categoryHttp.delete<Service.PageResponse<LevelCrossings>>({
    url: `/v1/structure/level-crossing/${id}`
  });
};

export const exportExcel = ({ ...rest }) => {
  return categoryHttp.downloadFile(
    { url: '/v1/structure/level-crossing/export', params: { ...rest } },
    { saveAs: true, noMessage: true }
  );
};
