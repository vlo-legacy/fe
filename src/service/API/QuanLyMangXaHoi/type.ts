import { StatusEnums } from '@/constants/enums';

export interface SocialMediaLink {
  id: string;
  name: string;
  code: string;
  description: string;
  iconUrl: string;
  status: StatusEnums;
}

export interface SocialMediaLinkRequest {
  name: string;
  code: string;
  description: string;
  status: StatusEnums;
  iconUrl?: string;
}

export interface SocialMediaLinkPostData extends SocialMediaLinkRequest {
  id?: string; // Optional for PUT requests
  iconFile?: File;
}

export interface SocialMediaLinkParams extends Param.PageParams {
  keyword?: string;
  status?: StatusEnums;
}
