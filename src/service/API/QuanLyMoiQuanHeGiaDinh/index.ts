import { FamilyRelationship, FamilyRelationshipParams } from './type';
import { userHttp } from '@/service';

export type { FamilyRelationship, FamilyRelationshipParams };

export const getFamilyRelationship = (id: string) => {
  return userHttp.get<Service.Response<FamilyRelationship>>({
    url: `/v1/family-relationships/${id}`
  });
};

export const filterFamilyRelationships = (params: FamilyRelationshipParams) => {
  return userHttp.get<Service.PageResponse<FamilyRelationship>>({
    url: `/v1/family-relationships/filter`,
    params
  });
};

export const postFamilyRelationship = (data: FamilyRelationship) => {
  return userHttp.post<Service.Response<FamilyRelationship>>({
    url: `/v1/family-relationships`,
    data
  });
};

export const putFamilyRelationship = (data: FamilyRelationship, id: string) => {
  return userHttp.put<Service.Response<FamilyRelationship>>({
    url: `/v1/family-relationships/${id}`,
    data
  });
};

export const deleteFamilyRelationship = (id: string) => {
  return userHttp.delete<Service.Response<string>>({
    url: `/v1/family-relationships/${id}`
  });
};

export const patchFamilyRelationship = (id: string) => {
  return userHttp.patch<Service.Response<FamilyRelationship>>({
    url: `/v1/family-relationships/${id}`
  });
};
