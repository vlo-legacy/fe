import { ActionEnums } from '@/constants/enums';
import { QuanLyNganHangApi } from '@/service/API';

export interface BankDialogProps {
  open: boolean;
  close: () => void;
  data?: QuanLyNganHangApi.Bank;
  onSuccess: (message: string) => void;
  action: ActionEnums;
}
