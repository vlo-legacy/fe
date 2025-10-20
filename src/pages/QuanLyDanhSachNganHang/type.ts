import { ActionEnums } from '@/constants/enums';
import { QuanLyNganHangApi } from '@/service/API';

export interface BankDialogProps {
  open: boolean;
  close: () => void;
  data?: QuanLyNganHangApi.Bank;
  onSuccess: (message: string) => void;
  action: ActionEnums;
}

export interface BanksGraphqlResponse {
  banks: BankData;
}

export interface BankData {
  data: QuanLyNganHangApi.Bank[];
  limit: number;
  page: number;
  total: number;
  totalPages: number;
}
