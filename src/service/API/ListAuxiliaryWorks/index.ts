import { ListAuxiliaryWorks } from './types';
import { categoryHttp } from '@/service';

export const getListAuxiliaryWorks = (body: any, url: string) => {
  return categoryHttp.post<Service.PageResponse<ListAuxiliaryWorks>>({
    url: url,
    data: body
  });
};

export const getDetailAuxiliaryWorks = (url: string) => {
  return categoryHttp.get<Service.PageResponse<ListAuxiliaryWorks>>({
    url: url
  });
};

export const createAuxiliaryWorks = (body: any, url: string) => {
  return categoryHttp.post<Service.PageResponse<ListAuxiliaryWorks>>({
    url: url,
    data: body
  });
};

export const updateAuxiliaryWorks = (body: any, url: string) => {
  return categoryHttp.put<Service.PageResponse<ListAuxiliaryWorks>>({
    url: url + `/${body.id}`,
    data: body
  });
};

export const deleteAuxiliaryWorks = (url: string) => {
  return categoryHttp.delete<Service.PageResponse<ListAuxiliaryWorks>>({
    url: url
  });
};

export const exportExcel = ({ ...rest }) => {
  return categoryHttp.downloadFile(
    { url: '/v1/culverts/export', params: { ...rest } },
    { saveAs: true, noMessage: true }
  );
};

export const getSign = () => {
  return categoryHttp.get<Service.PageResponse<ListAuxiliaryWorks>>({
    url: `/v1/category/signpost-pole-type`,
    params: {
      page: 0,
      size: 1000
    }
  });
};

export const getAuxiliaryWorks = () => {
  return categoryHttp.get<Service.PageResponse<ListAuxiliaryWorks>>({
    url: `/v1/category/auxiliary-type`,
    params: {
      page: 0,
      size: 1000
    }
  });
};

export const getNameObject = (url: string) => {
  return categoryHttp.get<Service.PageResponse<ListAuxiliaryWorks>>({
    url: url,
    params: {
      page: 0,
      size: 1000
    }
  });
};

export const getListRoadMarkings = () => {
  return categoryHttp.get<Service.PageResponse<ListAuxiliaryWorks>>({
    url: `/v1/road-markings`,
    params: {
      page: 0,
      size: 1000
    }
  });
};
