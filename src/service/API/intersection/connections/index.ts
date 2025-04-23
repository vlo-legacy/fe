import { categoryHttp } from '@/service';

export const APP_CODE = `${import.meta.env.VITE_APP_CODE}`;

export const API_CONTEXT = `connections`;

export const search = ({ ...rest }) => {
  return categoryHttp.get<Service.Response<any>>(
    { url: `/v1/${API_CONTEXT}/search`, params: { ...rest } },
    {
      errorMessageMode: 'none'
    }
  );
};

export const create = (req: any) => {
  return categoryHttp.post<Service.Response<any>>(
    { url: `/v1/${API_CONTEXT}`, data: req },
    {
      errorMessageMode: 'none'
    }
  );
};

export const update = (req: any) => {
  return categoryHttp.put<Service.Response<any>>(
    { url: `/v1/${API_CONTEXT}`, data: req },
    {
      errorMessageMode: 'none'
    }
  );
};

export const detail = (id: number) => {
  return categoryHttp.get<Service.Response<any>>(
    { url: `/v1/${API_CONTEXT}/${id}` },
    {
      errorMessageMode: 'none'
    }
  );
};

export const deleteOne = (id: number) => {
  return categoryHttp.delete<Service.Response<any>>(
    { url: `/v1/${API_CONTEXT}/${id}` },
    {
      errorMessageMode: 'none'
    }
  );
};

export const exportExcel = ({ ...rest }) => {
  return categoryHttp.downloadFile(
    { url: `/v1/${API_CONTEXT}/export`, params: { ...rest } },
    { saveAs: true, noMessage: true }
  );
};
