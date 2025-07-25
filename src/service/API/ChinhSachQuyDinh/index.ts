import { ChangeStatusPolicyParams, Policy, SearchPolicyParams } from './type';
import { cmsHttp } from '@/service';

export type { Policy, SearchPolicyParams };

export const getPolicies = (params: SearchPolicyParams) => {
  return cmsHttp.get<Service.PageResponse<Policy>>({
    url: `/cms/v1/policy/list`,
    params: params
  });
};

export const postPolicies = (data: Policy) => {
  return cmsHttp.post<Service.PageResponse<Policy>>({
    url: `/cms/v1/policy`,
    data
  });
};

export const putPolicies = (data: Policy) => {
  return cmsHttp.put<Service.PageResponse<Policy>>({
    url: `/cms/v1/policy/${data.id}`,
    data
  });
};

export const changeStatusPolicy = (id: string, status: ChangeStatusPolicyParams) => {
  return cmsHttp.put<Service.PageResponse<string>>({
    url: `/cms/v1/policy/status/${id}`,
    data: status
  });
};

export const deletePolicy = (id: string) => {
  return cmsHttp.delete<Service.PageResponse<string>>({
    url: `/cms/v1/policy/${id}`
  });
};
