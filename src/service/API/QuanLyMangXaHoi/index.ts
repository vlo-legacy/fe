import { SocialMediaLink, SocialMediaLinkParams } from './type';
import { cmsHttp } from '@/service';

export type { SocialMediaLink, SocialMediaLinkParams };

export const getSocialMediaLink = (id: string) => {
  return cmsHttp.get<Service.Response<SocialMediaLink>>({
    url: `/v1/social-media-links/${id}`
  });
};

export const filterSocialMediaLinks = (params: SocialMediaLinkParams) => {
  return cmsHttp.post<Service.PageResponse<SocialMediaLink>>({
    url: `/v1/social-media-links/filter`,
    data: params
  });
};

export const postSocialMediaLink = (data: SocialMediaLink) => {
  return cmsHttp.post<Service.Response<SocialMediaLink>>({
    url: `/v1/social-media-links`,
    data
  });
};

export const putSocialMediaLink = (data: SocialMediaLink, id: string) => {
  return cmsHttp.put<Service.Response<SocialMediaLink>>({
    url: `/v1/social-media-links/${id}`,
    data
  });
};

export const deleteSocialMediaLink = (id: string) => {
  return cmsHttp.delete<Service.Response<string>>({
    url: `/v1/social-media-links/${id}`
  });
};

export const patchSocialMediaLink = (id: string) => {
  return cmsHttp.patch<Service.Response<SocialMediaLink>>({
    url: `/v1/social-media-links/${id}`
  });
};
