import { ActionEnums } from '@/constants/enums';
import { QuanLyQuocGiaApi } from '@/service/API';

export interface CountryDialogProps {
  open: boolean;
  close: () => void;
  data?: QuanLyQuocGiaApi.Country;
  onSuccess: (message: string) => void;
  action: ActionEnums;
}
