import { ChangeStatusPolicyParams, Policy, SearchPolicyParams } from './type';
import { kratosHttp } from '@/service';

export type { Policy, SearchPolicyParams };

export const getPolicies = (params: SearchPolicyParams) => {
  return kratosHttp.get<Service.PageResponse<Policy>>({
    url: `/cms/v1/policy/list`,
    params: params
  });
};

export const postPolicies = (data: Policy) => {
  return kratosHttp.post<Service.PageResponse<Policy>>({
    url: `/cms/v1/policy`,
    data
  });
};

export const putPolicies = (data: Policy) => {
  return kratosHttp.put<Service.PageResponse<Policy>>({
    url: `/cms/v1/policy/${data.id}`,
    data
  });
};

export const changeStatusPolicy = (id: string, status: ChangeStatusPolicyParams) => {
  return kratosHttp.put<Service.PageResponse<string>>({
    url: `/cms/v1/policy/status/${id}`,
    data: status
  });
};

export const deletePolicy = (id: string) => {
  return kratosHttp.delete<Service.PageResponse<string>>({
    url: `/cms/v1/policy/${id}`
  });
};
