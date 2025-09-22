import { DefaultOptionType } from 'antd/es/select';
import { ActionEnums } from '@/constants/enums';
import { QuanLyDuyetBaoCaoTKNHApi } from '@/service/API';

export interface DialogBankAccountProps {
  open: boolean;
  close: (isReload?: boolean) => void;
  data?: QuanLyDuyetBaoCaoTKNHApi.BankAccountReportResponse;
  action: ActionEnums;
  bankAvailable: DefaultOptionType[];
  countriesAvailable: DefaultOptionType[];
}
