import { SocialMediaLink, SocialMediaLinkParams } from './type';
import { userHttp } from '@/service';

export type { SocialMediaLink, SocialMediaLinkParams };

export const getSocialMediaLink = (id: string) => {
  return userHttp.get<Service.Response<SocialMediaLink>>({
    url: `/v1/social-media-links/${id}`
  });
};

export const filterSocialMediaLinks = (params: SocialMediaLinkParams) => {
  return userHttp.get<Service.PageResponse<SocialMediaLink>>({
    url: `/v1/social-media-links/filter`,
    params
  });
};

export const postSocialMediaLink = (data: SocialMediaLink) => {
  return userHttp.post<Service.Response<SocialMediaLink>>({
    url: `/v1/social-media-links`,
    data
  });
};

export const putSocialMediaLink = (data: SocialMediaLink, id: string) => {
  return userHttp.put<Service.Response<SocialMediaLink>>({
    url: `/v1/social-media-links/${id}`,
    data
  });
};

export const deleteSocialMediaLink = (id: string) => {
  return userHttp.delete<Service.Response<string>>({
    url: `/v1/social-media-links/${id}`
  });
};

export const patchSocialMediaLink = (id: string) => {
  return userHttp.patch<Service.Response<SocialMediaLink>>({
    url: `/v1/social-media-links/${id}`
  });
};
