import { ActionEnums } from '@/constants/enums';
import { QuanLyMangXaHoiApi } from '@/service/API';

export interface SocialMediaLinkDialogProps {
  open: boolean;
  close: () => void;
  data?: QuanLyMangXaHoiApi.SocialMediaLink;
  onSuccess: (message: string) => void;
  action: ActionEnums;
}
