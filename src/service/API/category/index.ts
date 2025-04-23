import { Category, StaticConfig } from './types';
import { categoryHttp } from '@/service';

export type { Category, StaticConfig };

export const getListStaticConfig = (params: any, type: string) => {
  return categoryHttp.get<Service.Response<StaticConfig>>({
    url: `/v1/static-config/${type}`
  });
};

export const getListCategoryOrther = (params: { page?: number; size?: number }, url: string) => {
  const { page = 0, size = 1000 } = params || {};
  return categoryHttp.get<Service.PageResponse<Category>>({
    url: `/v1/${url}`,
    params: { page, size }
  });
};
export const getList = (
  params: { page?: number; size?: number; keySearch?: string | null; groupList?: any },
  group: string
) => {
  const { page = 0, size = 1000, keySearch = null, groupList = null } = params || {};
  return categoryHttp.get<Service.PageResponse<Category>>({
    url: `/v1/category/${group || 'all'}`,
    params: { page, size, keySearch, groupList }
  });
};
export const create = (body: { name: string; description: string }, group: string) => {
  return categoryHttp.post<Service.PageResponse<Category>>({
    url: `/v1/category/${group}`,
    data: body
  });
};
export const update = (body: { name: string; description: string }, group: string) => {
  return categoryHttp.put<Service.PageResponse<Category>>({
    url: `/v1/category/${group}`,
    data: body
  });
};
export const deleteOne = (id: string, group: string) => {
  return categoryHttp.delete<Service.PageResponse<Category>>({
    url: `/v1/category/${group}/${id}`
  });
};

export const exportExcel = (rest: any, group: string) => {
  return categoryHttp.downloadFile(
    { url: `/v1/category/${group || 'all'}/export`, params: { ...rest } },
    { saveAs: true, noMessage: true }
  );
};

export const getGroupList = (params: { page: number; size: number; parentId: number }) => {
  return categoryHttp.get<Service.PageResponse<Category>>({
    url: `/v1/category-group`,
    params: params
  });
};
