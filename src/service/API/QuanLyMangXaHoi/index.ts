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

export const postSocialMediaLink = (formData: FormData) => {
  return userHttp.formData<Service.Response<SocialMediaLink>>({
    url: `/v1/social-media-links`,
    data: formData
  });
};

export const putSocialMediaLink = (id: string, formData: FormData) => {
  return userHttp.formData<Service.Response<SocialMediaLink>>({
    url: `/v1/social-media-links/${id}`,
    data: formData,
    method: 'PUT'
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
