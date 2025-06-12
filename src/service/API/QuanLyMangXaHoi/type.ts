import { StatusEnums } from '@/constants/enums';

export interface SocialMediaLink {
  id: string;
  name: string;
  code: string;
  description: string;
  iconUrl: string;
  status: StatusEnums;
}

export interface SocialMediaLinkParams extends Param.PageParams {
  keyword?: string;
  status?: StatusEnums;
}
