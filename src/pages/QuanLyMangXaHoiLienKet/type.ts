import { ActionEnums } from '@/constants/enums';
import { QuanLyMangXaHoiApi } from '@/service/API';

export interface SocialMediaLinkDialogProps {
  open: boolean;
  close: () => void;
  data?: QuanLyMangXaHoiApi.SocialMediaLink;
  onSuccess: (message: string) => void;
  action: ActionEnums;
}

export interface SocialMediaLinks {
  socialMediaLinksFiltered: {
    socialMediaLinks: QuanLyMangXaHoiApi.SocialMediaLink[];
    pageInfo: {
      page: number;
      pageSize: number;
      total: number;
      totalPages: number;
    };
  };
}

export type UpdateSocialMediaLink = {
  name: string;
  code: string;
  description: string;
};
