import { ActionEnums } from '@/constants/enums';
import { QuanLyTaiKhoanApi } from '@/service/API';

export interface DialogViewProps {
  open: boolean;
  close: () => void;
  data?: QuanLyTaiKhoanApi.AccountSystemResponse;
}

export interface DialogUpdateProps {
  open: boolean;
  close: () => void;
  data?: QuanLyTaiKhoanApi.AccountSystemResponse;
  action: ActionEnums;
  onSuccess: (preload: boolean) => void;
}
