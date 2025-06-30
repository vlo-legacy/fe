import { TemplateRequest, TemplateResponse } from './types';
import { notificationHttp } from '@/service';

export type { TemplateRequest, TemplateResponse };

export const getAllTemplates = (params: Param.PageParams) => {
  return notificationHttp.get<Service.PageResponse<TemplateResponse>>({
    url: '/api/v1/templates',
    params
  });
};

export const createTemplate = (data: TemplateRequest) => {
  return notificationHttp.post<TemplateResponse>({
    url: '/api/v1/templates',
    data
  });
};

export const getTemplateById = (id: string) => {
  return notificationHttp.get<TemplateResponse>({
    url: `/api/v1/templates/${id}`
  });
};

export const deleteTemplate = (id: string) => {
  return notificationHttp.delete<void>({
    url: `/api/v1/templates/${id}`
  });
};
