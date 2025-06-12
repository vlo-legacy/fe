import { FamilyRelationship, FamilyRelationshipParams } from './type';
import { cmsHttp } from '@/service';

export type { FamilyRelationship, FamilyRelationshipParams };

export const getFamilyRelationship = (id: string) => {
  return cmsHttp.get<Service.Response<FamilyRelationship>>({
    url: `/v1/family-relationships/${id}`
  });
};

export const filterFamilyRelationships = (params: FamilyRelationshipParams) => {
  return cmsHttp.post<Service.PageResponse<FamilyRelationship>>({
    url: `/v1/family-relationships/filter`,
    data: params
  });
};

export const postFamilyRelationship = (data: FamilyRelationship) => {
  return cmsHttp.post<Service.Response<FamilyRelationship>>({
    url: `/v1/family-relationships`,
    data
  });
};

export const putFamilyRelationship = (data: FamilyRelationship, id: string) => {
  return cmsHttp.put<Service.Response<FamilyRelationship>>({
    url: `/v1/family-relationships/${id}`,
    data
  });
};

export const deleteFamilyRelationship = (id: string) => {
  return cmsHttp.delete<Service.Response<string>>({
    url: `/v1/family-relationships/${id}`
  });
};

export const patchFamilyRelationship = (id: string) => {
  return cmsHttp.patch<Service.Response<FamilyRelationship>>({
    url: `/v1/family-relationships/${id}`
  });
};
