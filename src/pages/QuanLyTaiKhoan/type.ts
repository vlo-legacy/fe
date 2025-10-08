import { QuanLyTaiKhoanApi } from '@/service/API';

export interface DialogViewProps {
  open: boolean;
  close: (isReload?: boolean) => void;
  data?: QuanLyTaiKhoanApi.Customer;
}

export interface OTPBody {
  Code: string;
  ExpiresIn: string;
  Type: string;
}
