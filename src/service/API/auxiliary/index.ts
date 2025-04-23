import { Category } from './types';
import { categoryHttp } from '@/service';

export type { Category };
export const getList = (params: any, type: string) => {
  return categoryHttp.get<Service.PageResponse<Category>>({
    url: `/v1/auxiliary/${type || 'all'}/search`,
    params: params
  });
};
export const create = (body: { name: string; description: string }, type: string) => {
  return categoryHttp.post<Service.PageResponse<Category>>({
    url: `/v1/auxiliary/${type}`,
    data: body
  });
};
export const update = (body: { name: string; description: string }, type: string) => {
  return categoryHttp.put<Service.PageResponse<Category>>({
    url: `/v1/auxiliary/${type}`,
    data: body
  });
};
export const detail = (id: any, type: string) => {
  return categoryHttp.get<Service.Response<any>>(
    { url: `/v1/auxiliary/${type}/detail/${id}` },
    {
      errorMessageMode: 'none'
    }
  );
};
export const deleteOne = (id: any, type: string) => {
  return categoryHttp.delete<Service.PageResponse<Category>>({
    url: `/v1/auxiliary/${type}/${id}`
  });
};

export const exportExcel = (rest: any, type: string) => {
  return categoryHttp.downloadFile(
    { url: `/v1/auxiliary/${type || 'all'}/export`, params: { ...rest } },
    { saveAs: true, noMessage: true }
  );
};

// export const getGroupList = (params: { page: number; size: number; parentId: number }) => {
//   return categoryHttp.get<Service.PageResponse<Category>>({
//     url: `/v1/category-group`,
//     params: params
//   });
// };
